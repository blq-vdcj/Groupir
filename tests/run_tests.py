#!/usr/bin/env python3
"""Groupir automated test & audit suite (zero external dependencies).

Runs in CI (.github/workflows/ci-audit.yml) and locally via `python3 tests/run_tests.py`.
Excluded from AMO release archives (manifest.json + icons/ + src/ only).
"""

import json
import os
import re
import subprocess
import sys
import tempfile
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def read_text(rel: str) -> str:
    return (ROOT / rel).read_text(encoding="utf-8")


def test_manifest_and_versions() -> list[str]:
    errs = []
    manifest = json.loads(read_text("manifest.json"))
    ver = manifest.get("version", "")

    if manifest.get("manifest_version") != 3:
        errs.append("manifest_version must be 3")
    if manifest.get("name") != "Groupir - Quality of Life for Gemini":
        errs.append(f"unexpected extension name: {manifest.get('name')}")
    if manifest.get("browser_specific_settings", {}).get("gecko", {}).get("id") != "regroupini@blq.dev":
        errs.append("gecko.id must remain regroupini@blq.dev")
    if manifest.get("permissions") != ["storage", "activeTab"]:
        errs.append(f"unexpected permissions: {manifest.get('permissions')}")
    if manifest.get("optional_host_permissions") != ["https://api.github.com/*"]:
        errs.append(f"unexpected optional_host_permissions: {manifest.get('optional_host_permissions')}")

    csp = manifest.get("content_security_policy", {}).get("extension_pages", "")
    if "default-src 'self'" not in csp or "connect-src 'self' https://api.github.com" not in csp:
        errs.append(f"invalid extension_pages CSP: {csp}")

    if manifest.get("default_locale") != "en":
        errs.append("default_locale must be 'en'")
    en_msg = json.loads(read_text("_locales/en/messages.json"))
    fr_msg = json.loads(read_text("_locales/fr/messages.json"))
    if set(en_msg.keys()) != set(fr_msg.keys()):
        errs.append(f"locale key mismatch: en-fr={set(en_msg)-set(fr_msg)}, fr-en={set(fr_msg)-set(en_msg)}")
    for lang, data in (("en", en_msg), ("fr", fr_msg)):
        desc_len = len(data.get("extDescription", {}).get("message", ""))
        if desc_len == 0 or desc_len > 132:
            errs.append(f"extDescription ({lang}) length {desc_len} must be 1..132 chars (Chrome Web Store limit)")

    used_i18n = {"extDescription"}
    for p in (ROOT / "src").rglob("*"):
        if p.suffix in (".html", ".js"):
            src_txt = p.read_text(encoding="utf-8")
            used_i18n.update(re.findall(r'data-i18n="([^"]+)"', src_txt))
            used_i18n.update(re.findall(r"\bt\(\s*['\"]([^'\"]+)['\"]", src_txt))
    unused_i18n = sorted(set(en_msg.keys()) - used_i18n)
    missing_i18n = sorted(used_i18n - set(en_msg.keys()))
    if unused_i18n:
        errs.append(f"unused locale keys in _locales: {unused_i18n}")
    if missing_i18n:
        errs.append(f"missing locale keys referenced in src/: {missing_i18n}")

    for rel, needle in [
        ("src/popup/popup.html", f"v{ver}"),
        ("src/options/options.html", f"v{ver}"),
        ("src/sync/backup.js", f"'{ver}'"),
        ("src/sync/backup-ops.js", f"'{ver}'"),
        ("README.md", f"Version-{ver}"),
    ]:
        if needle not in read_text(rel):
            errs.append(f"version mismatch in {rel} (missing {needle})")

    return errs


def test_refs_and_security() -> list[str]:
    errs = []
    manifest = json.loads(read_text("manifest.json"))

    refs = {
        "manifest.json",
        "src/background/service-worker.js",
        manifest["action"]["default_popup"],
        manifest["options_ui"]["page"],
    }
    for p in (
        list(manifest["icons"].values())
        + manifest["background"]["scripts"]
        + list(manifest["action"]["default_icon"].values())
    ):
        refs.add(p)

    for cs in manifest["content_scripts"]:
        for key in ("js", "css"):
            lst = cs.get(key, [])
            dups = [x for x in lst if lst.count(x) > 1]
            if dups:
                errs.append(f"duplicate {key} in manifest: {sorted(set(dups))}")
            refs.update(lst)

    for html_rel in (manifest["action"]["default_popup"], manifest["options_ui"]["page"]):
        for attr in re.findall(r'(?:src|href)="([^"]+)"', read_text(html_rel)):
            if not attr.startswith(("http://", "https://", "#")):
                refs.add(os.path.normpath(os.path.join(os.path.dirname(html_rel), attr)))

    disk = {"manifest.json"}
    for folder in ("icons", "src"):
        for p in (ROOT / folder).rglob("*"):
            if p.is_file():
                disk.add(p.relative_to(ROOT).as_posix())

    if refs - disk:
        errs.append(f"missing referenced files: {sorted(refs - disk)}")
    if disk - refs:
        errs.append(f"orphan files on disk: {sorted(disk - refs)}")

    forbidden = [
        ("innerHTML", re.compile(r"\binnerHTML\b")),
        ("outerHTML", re.compile(r"\bouterHTML\b")),
        ("insertAdjacentHTML", re.compile(r"\binsertAdjacentHTML\b")),
        ("document.write", re.compile(r"\bdocument\.write\b")),
        ("eval", re.compile(r"\beval\s*\(")),
        ("new Function", re.compile(r"\bnew\s+Function\b")),
        ("debugger", re.compile(r"\bdebugger\b")),
        ("console.log", re.compile(r"\bconsole\.log\s*\(")),
    ]

    for rel in sorted(p for p in disk if p.endswith(".js")):
        txt = read_text(rel)
        if not rel.startswith("src/background/") and "globalThis.Groupir" not in txt:
            errs.append(f"missing globalThis.Groupir in {rel}")
        for label, rx in forbidden:
            if rx.search(txt):
                errs.append(f"forbidden '{label}' in {rel}")
        if re.search(r"\bfetch\s*\(", txt) and not rel.startswith("src/background/"):
            errs.append(f"unexpected fetch() in {rel}")
        if ("GITHUB_TOKEN" in txt or "GIST_TOKEN" in txt) and not rel.startswith(
            ("src/shared/schema", "src/sync/storage-io", "src/popup/github-panel", "src/popup/gist-panel", "src/options/gist-card", "src/background/")
        ):
            errs.append(f"unexpected token reference in {rel}")
        if "window.open(" in txt and "noopener" not in txt:
            errs.append(f"window.open without noopener in {rel}")
        if "onMessage.addListener" in txt and "sender" not in txt:
            errs.append(f"onMessage listener without sender check in {rel}")

    return errs


def test_companion_tools() -> list[str]:
    errs = []
    with tempfile.TemporaryDirectory() as tmp:
        tmp_path = Path(tmp)

        # 1. Test pack-codebase.py (both CODEBASE.md and DIFF.md)
        out_cb = tmp_path / "CODEBASE.md"
        out_diff = tmp_path / "DIFF.md"
        res = subprocess.run(
            [
                sys.executable,
                str(ROOT / "tools/pack-codebase.py"),
                "--repo-dir",
                str(ROOT),
                "--output",
                str(out_cb),
                "--diff-output",
                str(out_diff),
                "--repo-label",
                "blq-vdcj/Groupir",
            ],
            capture_output=True,
            text=True,
        )
        if res.returncode != 0 or not out_cb.is_file():
            errs.append(f"pack-codebase.py failed: {res.stderr.strip()}")
        else:
            cb_text = out_cb.read_text(encoding="utf-8")
            if not re.search(r"^### File: manifest\.json$", cb_text, re.MULTILINE):
                errs.append("CODEBASE.md missing manifest.json section")
            if re.search(r"^### File: docs/screenshots/", cb_text, re.MULTILINE):
                errs.append("CODEBASE.md leaked binary screenshots")

        # 2. Test antigravity-patch-watcher.py (validation, routing, deduplication)
        dl = tmp_path / "dl"
        repo = tmp_path / "repo"
        dl.mkdir()
        repo.mkdir()
        (dl / "groupir-patch-ci-20261206-1200.md").write_text(
            "---\nformat: groupir-antigravity-patch\nschema_version: 1\nrepo: blq-vdcj/Groupir\n---\n\n# Patch\n",
            encoding="utf-8",
        )
        (dl / "groupir-patch-invalid.md").write_text("# Invalid\n", encoding="utf-8")

        w1 = subprocess.run(
            [
                sys.executable,
                str(ROOT / "tools/antigravity-patch-watcher.py"),
                "--watch-dir",
                str(dl),
                "--repo-dir",
                str(repo),
                "--once",
                "--no-api",
            ],
            capture_output=True,
            text=True,
        )
        if w1.returncode != 0:
            errs.append(f"watcher failed: {w1.stderr.strip()}")
        inbox = sorted(p.name for p in (repo / ".agent/inbox").glob("*.md"))
        if inbox != ["groupir-patch-ci-20261206-1200.md"]:
            errs.append(f"watcher inbox mismatch: {inbox}")

        w2 = subprocess.run(
            [
                sys.executable,
                str(ROOT / "tools/antigravity-patch-watcher.py"),
                "--watch-dir",
                str(dl),
                "--repo-dir",
                str(repo),
                "--once",
                "--no-api",
            ],
            capture_output=True,
            text=True,
        )
        if "0 new patches" not in w2.stdout:
            errs.append(f"watcher dedup failed: {w2.stdout.strip()}")

        # 3. Test build-packages.py (Firefox + Chrome dual archives)
        pkg_dir = tmp_path / "dist"
        pkg = subprocess.run(
            [sys.executable, str(ROOT / "tools/build-packages.py"), "--out-dir", str(pkg_dir)],
            capture_output=True,
            text=True,
        )
        ver = json.loads(read_text("manifest.json")).get("version", "")
        ff_zip = pkg_dir / f"groupir-v{ver}-firefox.zip"
        ch_zip = pkg_dir / f"groupir-v{ver}-chrome.zip"
        if pkg.returncode != 0 or not ff_zip.is_file() or not ch_zip.is_file():
            errs.append(f"build-packages.py failed: {pkg.stderr.strip()}")
        else:
            with zipfile.ZipFile(ff_zip) as zf:
                ff_names = set(zf.namelist())
                ff_m = json.loads(zf.read("manifest.json").decode("utf-8"))
                if "browser_specific_settings" not in ff_m or "scripts" not in ff_m.get("background", {}):
                    errs.append("firefox archive manifest missing gecko settings or background.scripts")
                if "_locales/en/messages.json" not in ff_names or "_locales/fr/messages.json" not in ff_names:
                    errs.append("firefox archive missing _locales")
                if "src/background/service-worker.js" in ff_names:
                    errs.append("firefox archive should not include chrome-only service-worker.js")
            with zipfile.ZipFile(ch_zip) as zf:
                ch_names = set(zf.namelist())
                ch_m = json.loads(zf.read("manifest.json").decode("utf-8"))
                if "browser_specific_settings" in ch_m:
                    errs.append("chrome archive manifest must not contain browser_specific_settings")
                if ch_m.get("minimum_chrome_version") != "102":
                    errs.append(f"chrome archive missing minimum_chrome_version=102: {ch_m.get('minimum_chrome_version')}")
                if ch_m.get("background") != {"service_worker": "src/background/service-worker.js"}:
                    errs.append(f"chrome archive unexpected background: {ch_m.get('background')}")
                if "src/background/service-worker.js" not in ch_names:
                    errs.append("chrome archive missing src/background/service-worker.js")
                if "icons/icon-16.png" not in ch_names or "icons/icon-32.png" not in ch_names:
                    errs.append("chrome archive missing 16px/32px icons")
                if "_locales/en/messages.json" not in ch_names or "_locales/fr/messages.json" not in ch_names:
                    errs.append("chrome archive missing _locales")

    return errs


def test_code_quality_css_and_unit_tests() -> list[str]:
    errs = []
    src_root = ROOT / "src"

    # 1. File line-count cap (<= 250 lines for all JS and CSS files in src/)
    for p in sorted(src_root.rglob("*")):
        if p.is_file() and p.suffix in (".js", ".css"):
            line_count = len(p.read_text(encoding="utf-8").splitlines())
            if line_count > 250:
                errs.append(f"file exceeds 250-line cap ({line_count} lines): {p.relative_to(ROOT).as_posix()}")

    # 2. Verify every UI_ICONS.<key> reference exists in src/shared/icons.js
    icons_src = read_text("src/shared/icons.js")
    m_block = re.search(r"const UI_ICONS = \{([\s\S]*?)\};", icons_src)
    defined_icons = set(re.findall(r"^\s*([a-zA-Z0-9_]+)\s*:", m_block.group(1), re.MULTILINE)) if m_block else set()
    for p in sorted(src_root.rglob("*.js")):
        txt = p.read_text(encoding="utf-8")
        for key in set(re.findall(r"\bUI_ICONS\.([a-zA-Z0-9_]+)\b", txt)):
            if key not in defined_icons:
                errs.append(f"undefined UI_ICONS.{key} in {p.relative_to(ROOT).as_posix()}")

    # 3. Verify every CSS var(--...) is defined in its scope (content / popup / options)
    css_scopes = [
        ("content", sorted((src_root / "content" / "styles").glob("*.css"))),
        ("popup", sorted((src_root / "popup").glob("*.css"))),
        ("options", sorted((src_root / "options").glob("*.css"))),
    ]
    for scope_name, files in css_scopes:
        defined_vars = set()
        used_vars = []
        for f in files:
            txt = f.read_text(encoding="utf-8")
            defined_vars.update(re.findall(r"(--[a-zA-Z0-9_-]+)\s*:", txt))
            for var_name in re.findall(r"var\(\s*(--[a-zA-Z0-9_-]+)\s*\)", txt):
                used_vars.append((var_name, f.relative_to(ROOT).as_posix()))
        # Allow JS-set dynamic CSS custom properties if any (none currently without fallback)
        for var_name, rel in used_vars:
            if var_name not in defined_vars:
                errs.append(f"undefined CSS variable {var_name} in {rel} ({scope_name} scope)")

    # 4. Run node --check on all JS files and node --test on tests/unit.test.mjs
    node_bin = subprocess.run(["which", "node"], capture_output=True, text=True).stdout.strip()
    if node_bin:
        for p in sorted(src_root.rglob("*.js")):
            chk = subprocess.run([node_bin, "--check", str(p)], capture_output=True, text=True)
            if chk.returncode != 0:
                errs.append(f"JS syntax error in {p.relative_to(ROOT).as_posix()}: {chk.stderr.strip()}")
        unit_test = ROOT / "tests" / "unit.test.mjs"
        if unit_test.is_file():
            ut = subprocess.run([node_bin, "--test", str(unit_test)], capture_output=True, text=True)
            if ut.returncode != 0:
                errs.append(f"node --test failed:\n{ut.stdout}\n{ut.stderr}")

    return errs


def main() -> int:
    all_errors = []
    for name, fn in [
        ("manifest_and_versions", test_manifest_and_versions),
        ("refs_and_security", test_refs_and_security),
        ("companion_tools", test_companion_tools),
        ("code_quality_css_and_unit_tests", test_code_quality_css_and_unit_tests),
    ]:
        errs = fn()
        status = "PASS" if not errs else f"FAIL ({len(errs)})"
        print(f"[{status}] {name}")
        for e in errs:
            print(f"  - {e}")
        all_errors.extend(errs)

    if all_errors:
        print(f"\nTOTAL FAILURES: {len(all_errors)}")
        return 1
    print("\nALL TESTS PASSED.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
