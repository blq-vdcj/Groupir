---
name: review-gemini-patch
description: >-
  Review, audit, and selectively incorporate code change proposals exported from
  Gemini Chat via Groupir's "Send to Antigravity -> Code Patch" workflow
  (pasted directly in chat, dropped in .agent/inbox/groupir-patch-*.md, or
  routed automatically by tools/antigravity-patch-watcher.py).
---

# Review & Incorporate Gemini Code Patch

Use this workflow whenever the user asks to evaluate, review, or apply a Gemini
code patch (either pasted in the message, saved in `.agent/inbox/`, or located
in `~/Downloads/groupir-patch-*.md`).

## 1. Locate & Read the Patch

1. If the user pasted the patch inline, use it directly.
2. Otherwise, check `.agent/inbox/` for the newest `groupir-patch-*.md` file
   (excluding `.agent/inbox/processed/`). If `.agent/inbox/` is empty, check
   `~/Downloads/groupir-patch-*.md`.
3. Parse the optional YAML frontmatter (`format: groupir-antigravity-patch`):
   - `repo`, `branch`, `base_sha`, `folder`, `chat_url`, `exported_at`.

## 2. Check Repository Drift Against `base_sha`

Before judging or applying any change:
1. Run `git status --short` and `git rev-parse --short HEAD`.
2. If `base_sha` is present in frontmatter, run:
   ```bash
   git log --oneline <base_sha>..HEAD
   git diff --stat <base_sha>..HEAD
   ```
3. Flag any overlap between files modified since `base_sha` and the patch's
   `Affected Files` list so stale hunks are never applied blindly.

## 3. Critical Technical & Security Evaluation

Read every target file referenced by the patch on disk, then evaluate:
- **Correctness & Edge Cases**: Does the proposed logic actually match current
  symbols, load order, and DOM/storage contracts?
- **Security & Privacy**:
  - Zero `innerHTML` / `outerHTML` / `eval` / `new Function`.
  - No new permissions or external `fetch()` outside `src/background/github-poller.js`.
  - No secrets, tokens, or personal emails introduced.
- **Architecture & Modularity**:
  - Single-responsibility modules (keep files around or under ~250 lines).
  - Verify `manifest.json`, `popup.html`, and `options.html` wiring for any new
    or renamed files.

## 4. Report Verdict First (Never Apply Blindly)

Unless the user explicitly asked to apply immediately, present a concise review:
1. **Verdict**: `APPROVE`, `APPROVE WITH ADJUSTMENTS`, or `REJECT`.
2. **Drift check**: whether `HEAD` matches `base_sha` or diverged.
3. **Findings**: concrete bugs, improvements, or risks (grouped by severity).
4. **Proposed Plan**: exact files to edit/add and verification commands to run.

Wait for the user's confirmation before editing repository files.

## 5. Apply, Verify & Close the Loop

Once approved:
1. Apply the validated changes cleanly with `edit_file` / `write_file`.
2. Run project verification (syntax / audit / packaging if applicable).
3. If the patch came from `.agent/inbox/<file>.md`, move it to
   `.agent/inbox/processed/<file>.md` so it is not re-processed.
4. Summarize what was incorporated and remind the user that `git commit && git push`
   will trigger Groupir's **GitHub Auto-Refresh** back in Gemini Chat.
