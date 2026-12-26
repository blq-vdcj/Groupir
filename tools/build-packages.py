#!/usr/bin/env python3
"""Build release archives for both Firefox (AMO) and Chrome (Chrome Web Store).

Usage:
  python3 tools/build-packages.py
  python3 tools/build-packages.py --out-dir dist

Outputs:
  dist/groupir-v<VER>-firefox.zip  (Firefox MV3 manifest with gecko settings + background.scripts)
  dist/groupir-v<VER>-firefox.xpi  (Copy of the Firefox zip for local install)
  dist/groupir-v<VER>-chrome.zip   (Chrome MV3 manifest with background.service_worker)
"""

import argparse
import json
import shutil
import sys
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
INCLUDE_DIRS = ("_locales", "icons", "src")
CHROME_ONLY_FILES = {"src/background/service-worker.js"}


def build_chrome_manifest(firefox_manifest: dict) -> dict:
    chrome_manifest = json.loads(json.dumps(firefox_manifest))
    chrome_manifest.pop("browser_specific_settings", None)
    chrome_manifest["minimum_chrome_version"] = "102"
    chrome_manifest["background"] = {
        "service_worker": "src/background/service-worker.js",
    }
    return chrome_manifest


def collect_extension_files(include_chrome_only: bool) -> list[Path]:
    files = []
    for folder in INCLUDE_DIRS:
        base = ROOT / folder
        if not base.exists():
            continue
        for path in sorted(base.rglob("*")):
            if not path.is_file():
                continue
            rel = path.relative_to(ROOT).as_posix()
            if not include_chrome_only and rel in CHROME_ONLY_FILES:
                continue
            files.append(path)
    return files


def write_zip(dest: Path, manifest_obj: dict, include_chrome_only: bool) -> None:
    dest.parent.mkdir(parents=True, exist_ok=True)
    if dest.exists():
        dest.unlink()
    manifest_bytes = (json.dumps(manifest_obj, indent=2, ensure_ascii=False) + "\n").encode("utf-8")
    with zipfile.ZipFile(dest, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=9) as zf:
        zf.writestr("manifest.json", manifest_bytes)
        for path in collect_extension_files(include_chrome_only=include_chrome_only):
            rel = path.relative_to(ROOT).as_posix()
            zf.write(path, arcname=rel)


def main() -> int:
    parser = argparse.ArgumentParser(description="Package Groupir for Firefox and Chrome.")
    parser.add_argument("--out-dir", default=str(ROOT / "dist"), help="Output directory (default: dist)")
    args = parser.parse_args()

    out_dir = Path(args.out_dir).resolve()
    firefox_manifest = json.loads((ROOT / "manifest.json").read_text(encoding="utf-8"))
    version = firefox_manifest.get("version", "").strip()
    if not version:
        print("Error: manifest.json is missing version", file=sys.stderr)
        return 1

    chrome_manifest = build_chrome_manifest(firefox_manifest)

    out_dir.mkdir(parents=True, exist_ok=True)
    for old in out_dir.glob("groupir-v*.zip"):
        old.unlink()
    for old in out_dir.glob("groupir-v*.xpi"):
        old.unlink()

    firefox_zip = out_dir / f"groupir-v{version}-firefox.zip"
    firefox_xpi = out_dir / f"groupir-v{version}-firefox.xpi"
    chrome_zip = out_dir / f"groupir-v{version}-chrome.zip"

    write_zip(firefox_zip, firefox_manifest, include_chrome_only=False)
    shutil.copy2(firefox_zip, firefox_xpi)
    write_zip(chrome_zip, chrome_manifest, include_chrome_only=True)

    print(f"Built {firefox_zip.name} ({firefox_zip.stat().st_size} bytes)")
    print(f"Built {firefox_xpi.name} ({firefox_xpi.stat().st_size} bytes)")
    print(f"Built {chrome_zip.name} ({chrome_zip.stat().st_size} bytes)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
