# Privacy Policy — Groupir - Quality of Life for Gemini

**Effective date:** December 2026  
**Extension:** Groupir - Quality of Life for Gemini (`regroupini@blq.dev`)

## Summary

**Groupir does not collect, sell, track, or transmit any personal data to the developer or any third-party analytics service.**

All extension features operate locally inside your browser on `https://gemini.google.com/*` (covering `/app`, `/gem/*`, `/u/*`, and `/usage`).

---

## Data Stored Locally

Groupir uses the browser's built-in `storage.local` (and temporary `storage.session` / per-tab `sessionStorage`) APIs to store your workspace preferences and organization metadata on your device:

- Custom folders, subfolders, icons, colors, and local default instructions
- Conversation IDs and titles filed into folders or placed in the reversible local Trash
- Custom prompt snippets, `#tags`, and deletion tombstones (30-day TTL) for conflict-free multi-device merging
- Linked GitHub repository URLs and branch names (if you use GitHub Refresh)
- Cached Gemini 5-hour & weekly usage percentages/reset times read locally from `https://gemini.google.com/usage` (when **Usage limits (5h / 7d)** is enabled)
- Local sync metadata (random per-device ID, last sync timestamp, private Gist ID when Gist Sync is configured)
- Optional GitHub Personal Access Tokens (stored **locally only** in `storage.local`, read exclusively by the extension background script, never synced to browser cloud storage, and never included in JSON backups)

## Usage Limits Refresh (`gemini.google.com/usage`)

When **Usage limits (5h / 7d)** is enabled on desktop (toggleable at any time in the toolbar popup; automatic refresh is disabled on mobile browsers), Groupir periodically opens a short-lived inactive tab to `https://gemini.google.com/usage#rgi-bg-usage`, reads the displayed 5-hour and weekly quota percentages locally inside your browser, caches them in `storage.local`, and immediately closes the tab. No data leaves your browser.

## Local Exports (Send to Antigravity / Fork Chat)

When you click **Send to Antigravity** or **Fork Chat**, Groupir converts the active Gemini thread to Markdown locally in your browser so you can copy it to your clipboard, download a `.md` file, or pre-fill a new Gemini prompt. No network request is made.

## Optional Synchronization

You remain in full control of synchronization via independent toggles in **Sync & Backup**:

1. **Browser Sync (`storage.sync`)**: When enabled, Groupir stores a compressed snapshot of your folders, local instructions, filed chat titles/IDs, prompts, tags, Trash, GitHub repo links (never tokens), tombstones, and shared settings inside your browser's own built-in Sync storage (Firefox Sync on Firefox Desktop, Chrome Sync on Chrome). No developer servers are involved.
2. **GitHub Gist Sync (opt-in)**: When explicitly enabled with your own GitHub Personal Access Token (`Gists: Read & Write`), Groupir reads and updates a single private Secret Gist (`groupir-sync.json`) containing the same workspace snapshot directly on your own GitHub account via `https://api.github.com/gists`.

## Optional GitHub API Access

By default, Groupir makes **zero third-party network requests**.

Only if you explicitly enable **GitHub Auto-Refresh** or **GitHub Gist Sync** will the browser prompt you to grant optional host permission for `https://api.github.com/*`. Requests go directly from the extension's background script to GitHub's official API (`api.github.com`) and nowhere else.

## Permissions Used

- `storage`: Save your folders, Trash, prompts, tags, usage cache, and preferences locally (and optionally via `storage.sync`).
- `activeTab`: Read the active tab's URL when you click the toolbar icon so Groupir can detect whether an open `gemini.google.com` tab needs a reload or can receive popup actions.
- `optional_host_permissions` (`https://api.github.com/*`): Requested strictly on demand when you enable GitHub Auto-Refresh or GitHub Gist Sync.

## Data Deletion

You can export a portable JSON backup or permanently clear **all** local extension data (folders, Trash, prompts, tags, GitHub links, tokens, usage cache, and sync metadata — automatically pausing Sync) and your browser cloud Sync copy at any time from the **Sync & Backup** options page, delete your private `groupir-sync.json` Gist directly on GitHub, or uninstall the extension.

## Contact & Source Code

Groupir is open source under the MIT License:  
https://github.com/blq-vdcj/Groupir
