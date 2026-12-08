# Privacy Policy — Groupir - Gemini Quality of Life

**Effective date:** December 2026  
**Extension:** Groupir - Gemini Quality of Life (`regroupini@blq.dev`)

## Summary

**Groupir does not collect, sell, track, or transmit any personal data to the developer or any third-party analytics service.**

All extension features operate locally inside your browser on `https://gemini.google.com/app`.

---

## Data Stored Locally

Groupir uses the browser's built-in `storage.local` API to store your workspace preferences and organization metadata on your device:

- Custom folders, subfolders, icons, colors, and local default instructions
- Conversation IDs and titles filed into folders or placed in the reversible local Trash
- Custom prompt snippets and `#tags`
- Linked GitHub repository URLs and branch names (if you use GitHub Refresh)
- Optional GitHub Personal Access Tokens (stored **locally only** in `storage.local`, never synced to browser cloud storage, never included in JSON backups, and never exposed to `gemini.google.com` page scripts)

## Optional Synchronization

You remain in full control of synchronization via independent toggles in **Sync & Backup**:

1. **Browser Sync (`storage.sync`)**: When enabled, Groupir stores a compressed snapshot of your folders, prompts, tags, Trash, GitHub repo links (never tokens), and settings inside your browser's own built-in Sync storage (Firefox Sync on Firefox, Chrome Sync on Chrome). No developer servers are involved.
2. **GitHub Gist Sync (opt-in)**: When explicitly enabled with your own GitHub Personal Access Token (`Gists: Read & Write`), Groupir reads and updates a single private Secret Gist (`groupir-sync.json`) directly on your own GitHub account via `https://api.github.com/gists`.

## Optional GitHub API Access

By default, Groupir makes **zero external network requests**.

Only if you explicitly enable **GitHub Auto-Refresh** or **GitHub Gist Sync** will the browser prompt you to grant optional host permission for `https://api.github.com/*`. Requests go directly from your browser's background script to GitHub's official API (`api.github.com`) and nowhere else.

## Permissions Used

- `storage`: Save your folders, Trash, prompts, tags, and preferences locally (and optionally via `storage.sync`).
- `activeTab`: Allow the toolbar popup to communicate with the active `gemini.google.com` tab.
- `optional_host_permissions` (`https://api.github.com/*`): Requested strictly on demand when you enable GitHub Auto-Refresh or GitHub Gist Sync.

## Data Deletion

You can export or permanently clear all local extension data and cloud Sync copies at any time from the **Sync & Backup** options page, or by uninstalling the extension.

## Contact & Source Code

Groupir is open source under the MIT License:  
https://github.com/blq-vdcj/Groupir
