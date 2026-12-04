#!/usr/bin/env python3
"""Groupir -> Antigravity Level 3 Patch Watcher (zero external dependencies).

Watches a downloads directory for `groupir-patch-*.md` files exported by Groupir's
"Send to Antigravity -> Code Patch" mode, routes valid patches into `<repo>/.agent/inbox/`,
and optionally triggers a local Antigravity review conversation via ConversationService.
"""

import argparse
import hashlib
import json
import os
import re
import shutil
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

MAX_PATCH_BYTES = 512 * 1024
PATCH_GLOB = "groupir-patch-*.md"
FM_RE = re.compile(r"^---\r?\n([\s\S]*?)\r?\n---\s*")


def parse_frontmatter(text: str) -> dict:
    match = FM_RE.match(text)
    if not match:
        return {}
    meta = {}
    for line in match.group(1).splitlines():
        if ":" not in line:
            continue
        key, val = line.split(":", 1)
        meta[key.strip()] = val.strip().strip('"').strip("'")
    return meta


def load_state(state_path: Path) -> dict:
    if not state_path.is_file():
        return {"processed": {}}
    try:
        data = json.loads(state_path.read_text(encoding="utf-8"))
        if isinstance(data, dict) and isinstance(data.get("processed"), dict):
            return data
    except (OSError, json.JSONDecodeError):
        pass
    return {"processed": {}}


def save_state(state_path: Path, state: dict) -> None:
    state_path.parent.mkdir(parents=True, exist_ok=True)
    tmp = state_path.with_suffix(".tmp")
    tmp.write_text(json.dumps(state, indent=2, sort_keys=True), encoding="utf-8")
    tmp.replace(state_path)


def trigger_antigravity_review(dest_path: Path, meta: dict, args: argparse.Namespace) -> bool:
    if args.no_api:
        return False
    addr = args.ls_address or os.environ.get("ANTIGRAVITY_LS_ADDRESS", "").strip()
    token = args.csrf_token or os.environ.get("ANTIGRAVITY_CSRF_TOKEN", "").strip()
    project_id = args.project_id or os.environ.get("ANTIGRAVITY_PROJECT_ID", "").strip()

    if not addr or not token:
        print(
            "[watcher] Routed to inbox (Level 2). Set ANTIGRAVITY_LS_ADDRESS & "
            "ANTIGRAVITY_CSRF_TOKEN to auto-open a review conversation (Level 3)."
        )
        return False

    repo_label = meta.get("repo") or dest_path.stem
    payload = {
        "title": f"Review Gemini Patch: {repo_label}",
        "model": args.model,
        "tags": ["groupir-patch"],
        "prompt": [
            {
                "text": (
                    f"Follow the `review-gemini-patch` skill to audit and evaluate "
                    f"the patch at `{dest_path}`. Check git drift against `base_sha`, "
                    f"report your verdict and findings first, and wait for my confirmation "
                    f"before editing any repository files."
                )
            }
        ],
    }
    if project_id:
        payload["projectId"] = project_id

    url = f"http://{addr}/product.v1.ConversationService/CreateConversation"
    req = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        method="POST",
        headers={
            "Content-Type": "application/json",
            "Connect-Protocol-Version": "1",
            "x-antigravity-csrf-token": token,
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=15) as resp:
            body = json.loads(resp.read().decode("utf-8"))
            conv_id = body.get("conversation", {}).get("id", "unknown")
            print(f"[watcher] Started Antigravity review conversation: {conv_id}")
            return True
    except (urllib.error.URLError, OSError, json.JSONDecodeError) as exc:
        print(f"[watcher] Antigravity API call failed ({exc}); patch stays in {dest_path}")
        return False


def sweep_once(watch_dir: Path, inbox_dir: Path, state_path: Path, args: argparse.Namespace) -> int:
    if not watch_dir.is_dir():
        return 0
    state = load_state(state_path)
    processed = state["processed"]
    handled = 0

    for src in sorted(watch_dir.glob(PATCH_GLOB)):
        if not src.is_file():
            continue
        try:
            size = src.stat().st_size
            if size == 0 or size > MAX_PATCH_BYTES:
                continue
            raw = src.read_bytes()
        except OSError:
            continue

        digest = hashlib.sha256(raw).hexdigest()
        if digest in processed:
            continue

        text = raw.decode("utf-8", errors="replace")
        meta = parse_frontmatter(text)
        if meta.get("format") != "groupir-antigravity-patch":
            continue

        inbox_dir.mkdir(parents=True, exist_ok=True)
        dest = inbox_dir / src.name
        if dest.exists():
            dest = inbox_dir / f"{src.stem}-{digest[:6]}{src.suffix}"

        if args.move:
            shutil.move(str(src), str(dest))
        else:
            shutil.copy2(str(src), str(dest))

        print(f"[watcher] Imported patch -> {dest}")
        conv_started = trigger_antigravity_review(dest, meta, args)
        processed[digest] = {
            "source": str(src),
            "dest": str(dest),
            "repo": meta.get("repo", ""),
            "base_sha": meta.get("base_sha", ""),
            "imported_at": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
            "conversation_started": conv_started,
        }
        save_state(state_path, state)
        handled += 1

    return handled


def main() -> int:
    default_repo = Path(__file__).resolve().parent.parent
    parser = argparse.ArgumentParser(description="Watch for Groupir Gemini patches and route them to Antigravity.")
    parser.add_argument("--watch-dir", type=Path, default=Path.home() / "Downloads", help="Folder to watch (default: ~/Downloads)")
    parser.add_argument("--repo-dir", type=Path, default=default_repo, help="Target repository containing .agent/inbox/")
    parser.add_argument("--interval", type=float, default=2.0, help="Polling interval in seconds (default: 2.0)")
    parser.add_argument("--move", action="store_true", help="Move patch files out of --watch-dir instead of copying")
    parser.add_argument("--once", action="store_true", help="Run a single sweep and exit")
    parser.add_argument("--no-api", action="store_true", help="Only route patches to .agent/inbox/ (skip Antigravity API)")
    parser.add_argument("--model", default="pro", help="Antigravity model tier for review conversations (default: pro)")
    parser.add_argument("--ls-address", default="", help="Override ANTIGRAVITY_LS_ADDRESS")
    parser.add_argument("--csrf-token", default="", help="Override ANTIGRAVITY_CSRF_TOKEN")
    parser.add_argument("--project-id", default="", help="Override ANTIGRAVITY_PROJECT_ID")
    args = parser.parse_args()

    inbox_dir = args.repo_dir / ".agent" / "inbox"
    state_path = inbox_dir / ".watcher-state.json"

    if args.once:
        count = sweep_once(args.watch_dir, inbox_dir, state_path, args)
        print(f"[watcher] Sweep complete ({count} new patch{'es' if count != 1 else ''}).")
        return 0

    print(f"[watcher] Watching {args.watch_dir} -> {inbox_dir} (every {args.interval}s, Ctrl+C to stop)")
    try:
        while True:
            sweep_once(args.watch_dir, inbox_dir, state_path, args)
            time.sleep(max(0.5, args.interval))
    except KeyboardInterrupt:
        print("\n[watcher] Stopped.")
        return 0


if __name__ == "__main__":
    sys.exit(main())
