#!/usr/bin/env python3
"""Pack repository text source files into a single clean CODEBASE.md for Gemini Chat.

Zero external dependencies. Skips binaries, screenshots, icons, dist/, lockfiles,
and generated artifacts so Gemini's native GitHub connector reads 100% of the code.
"""

import argparse
import datetime
import re
import subprocess
import sys
from pathlib import Path

MAX_FILE_BYTES = 150 * 1024

SKIP_DIRS = {
    ".git",
    "dist",
    "build",
    "node_modules",
    "vendor",
    "__pycache__",
    "screenshots",
    "icons",
}

SKIP_FILENAMES = {
    "codebase.md",
    "package-lock.json",
    "yarn.lock",
    "pnpm-lock.yaml",
    "cargo.lock",
    "poetry.lock",
    ".ds_store",
}

BINARY_EXTS = {
    ".png", ".jpg", ".jpeg", ".gif", ".webp", ".ico", ".bmp", ".tiff", ".avif",
    ".pdf", ".zip", ".xpi", ".gz", ".tgz", ".tar", ".7z", ".rar",
    ".woff", ".woff2", ".ttf", ".otf", ".eot",
    ".mp3", ".wav", ".ogg", ".mp4", ".mov", ".webm",
    ".wasm", ".exe", ".dll", ".so", ".dylib", ".pyc", ".class", ".jar", ".bin", ".db", ".sqlite",
}

EXT_TO_LANG = {
    ".js": "js", ".mjs": "js", ".cjs": "js", ".jsx": "jsx", ".ts": "ts", ".tsx": "tsx",
    ".json": "json", ".css": "css", ".scss": "scss", ".html": "html", ".htm": "html",
    ".xml": "xml", ".svg": "xml", ".md": "markdown", ".py": "python", ".sh": "bash",
    ".yml": "yaml", ".yaml": "yaml", ".toml": "toml", ".rs": "rust", ".go": "go",
}


def git_output(repo_root: Path, args: list[str]) -> str:
    try:
        res = subprocess.run(
            ["git", *args], cwd=repo_root, capture_output=True, text=True, check=True
        )
        return res.stdout.strip()
    except (OSError, subprocess.CalledProcessError):
        return ""


def should_skip(rel_path: str) -> bool:
    parts = Path(rel_path).parts
    if any(p.lower() in SKIP_DIRS for p in parts[:-1]):
        return True
    base = parts[-1].lower()
    if base in SKIP_FILENAMES:
        return True
    if base.endswith(".min.js") or base.endswith(".min.css"):
        return True
    if Path(base).suffix.lower() in BINARY_EXTS:
        return True
    return False


def safe_fence(text: str) -> str:
    longest = max((len(m.group(0)) for m in re.finditer(r"`{3,}", text)), default=2)
    return "`" * max(3, longest + 1)


def list_candidate_files(repo_root: Path) -> list[str]:
    tracked = git_output(repo_root, ["ls-files"])
    if tracked:
        return sorted(tracked.splitlines())
    return sorted(
        p.relative_to(repo_root).as_posix()
        for p in repo_root.rglob("*")
        if p.is_file()
    )


def pack_repository(repo_root: Path, output_path: Path, repo_label: str = "", branch: str = "main") -> tuple[int, int]:
    sha = git_output(repo_root, ["rev-parse", "HEAD"])
    short_sha = sha[:7] if sha else "unknown"
    files = []
    skipped = 0

    for rel in list_candidate_files(repo_root):
        if should_skip(rel):
            skipped += 1
            continue
        full = repo_root / rel
        if not full.is_file():
            continue
        try:
            raw = full.read_bytes()
        except OSError:
            skipped += 1
            continue
        if len(raw) > MAX_FILE_BYTES or b"\x00" in raw[:4096]:
            skipped += 1
            continue
        text = raw.decode("utf-8", errors="replace").replace("\r\n", "\n")
        files.append((rel, text))

    now_iso = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    header = [
        f"# Codebase Snapshot{f': {repo_label}' if repo_label else ''}",
        "",
        f"- **Source branch**: `{branch}`",
        f"- **Base commit SHA**: `{sha or 'unknown'}` (`{short_sha}`)",
        f"- **Generated at**: `{now_iso}`",
        f"- **Files included**: {len(files)} text source files ({skipped} binary/ignored skipped)",
        "",
        "## File Tree",
        *[f"- `{rel}`" for rel, _ in files],
        "",
        "---",
        "",
    ]

    sections = []
    for rel, text in files:
        fence = safe_fence(text)
        lang = EXT_TO_LANG.get(Path(rel).suffix.lower(), "")
        sections.append(f"### File: {rel}\n{fence}{lang}\n{text.rstrip()}\n{fence}")

    output_path.parent.mkdir(parents=True, exist_ok=True)
    output_path.write_text("\n".join(header) + "\n\n".join(sections) + "\n", encoding="utf-8")
    return len(files), output_path.stat().st_size


def pack_diff(repo_root: Path, diff_output: Path, repo_label: str = "", branch: str = "main") -> tuple[bool, int]:
    head_sha = git_output(repo_root, ["rev-parse", "HEAD"])
    prev_sha = git_output(repo_root, ["rev-parse", "HEAD~1"])
    if not head_sha or not prev_sha:
        return False, 0

    changed_raw = git_output(repo_root, ["diff", "--name-only", prev_sha, head_sha])
    changed = [f for f in changed_raw.splitlines() if f and not should_skip(f)]
    if not changed:
        return False, 0

    diff_text = git_output(repo_root, ["diff", "--unified=3", prev_sha, head_sha, "--", *changed])
    if not diff_text.strip():
        return False, 0

    now_iso = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    fence = safe_fence(diff_text)
    body = "\n".join([
        f"# Codebase Diff{f': {repo_label}' if repo_label else ''}",
        "",
        f"- **Source branch**: `{branch}`",
        f"- **Base commit**: `{prev_sha}` (`{prev_sha[:7]}`)",
        f"- **Head commit**: `{head_sha}` (`{head_sha[:7]}`)",
        f"- **Generated at**: `{now_iso}`",
        f"- **Changed text files**: {len(changed)}",
        "",
        "## Changed Files",
        *[f"- `{f}`" for f in changed],
        "",
        "## Unified Diff",
        f"{fence}diff",
        diff_text.rstrip(),
        fence,
        "",
    ])
    diff_output.parent.mkdir(parents=True, exist_ok=True)
    diff_output.write_text(body, encoding="utf-8")
    return True, diff_output.stat().st_size


def main() -> int:
    default_repo = Path(__file__).resolve().parent.parent
    parser = argparse.ArgumentParser(description="Pack repo source files into a single CODEBASE.md (and optional DIFF.md).")
    parser.add_argument("--repo-dir", type=Path, default=default_repo)
    parser.add_argument("--output", type=Path, default=default_repo / "CODEBASE.md")
    parser.add_argument("--diff-output", type=Path, default=None, help="Optional path to write unified DIFF.md (HEAD~1..HEAD)")
    parser.add_argument("--repo-label", default="")
    parser.add_argument("--branch", default="main")
    args = parser.parse_args()

    count, size = pack_repository(args.repo_dir.resolve(), args.output.resolve(), args.repo_label, args.branch)
    print(f"Packed {count} files -> {args.output} ({size / 1024:.1f} KB)")
    if args.diff_output:
        ok, dsize = pack_diff(args.repo_dir.resolve(), args.diff_output.resolve(), args.repo_label, args.branch)
        if ok:
            print(f"Packed diff -> {args.diff_output} ({dsize / 1024:.1f} KB)")
        else:
            print("No text diff generated (initial commit or binary-only change).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
