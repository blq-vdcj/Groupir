# Codebase Snapshot: blq-vdcj/Groupir

- **Source branch**: `main`
- **Base commit SHA**: `1eb91514c01f3714b8d8727ef57eb9f095b9901d` (`1eb9151`)
- **Generated at**: `2026-12-26T21:09:22Z`
- **Files included**: 157 text source files (17 binary/ignored skipped)

## File Tree
- `.github/workflows/ci-audit.yml`
- `.github/workflows/gemini-branch.yml`
- `.gitignore`
- `LICENSE`
- `PRIVACY.md`
- `README.md`
- `_locales/en/messages.json`
- `_locales/fr/messages.json`
- `manifest.json`
- `src/background/gist-sync.js`
- `src/background/github-poller.js`
- `src/background/service-worker.js`
- `src/background/usage-refresh.js`
- `src/content/main.js`
- `src/content/styles/bulk-delete.css`
- `src/content/styles/components-forms.css`
- `src/content/styles/components.css`
- `src/content/styles/folders-chats.css`
- `src/content/styles/folders-modals.css`
- `src/content/styles/folders-rows.css`
- `src/content/styles/folders-studio.css`
- `src/content/styles/folders-tree.css`
- `src/content/styles/handoff-modal.css`
- `src/content/styles/handoff-triggers.css`
- `src/content/styles/layout-mode.css`
- `src/content/styles/outline.css`
- `src/content/styles/overlays.css`
- `src/content/styles/palette.css`
- `src/content/styles/prompts.css`
- `src/content/styles/stealth.css`
- `src/content/styles/tags.css`
- `src/content/styles/token-counter.css`
- `src/content/styles/tokens.css`
- `src/content/styles/trash.css`
- `src/content/styles/usage-limits.css`
- `src/features/bulk-delete/confirm-modal.js`
- `src/features/bulk-delete/controller.js`
- `src/features/bulk-delete/executor.js`
- `src/features/bulk-delete/input-guards.js`
- `src/features/bulk-delete/load-more.js`
- `src/features/bulk-delete/row-selection.js`
- `src/features/bulk-delete/sidebar-trigger.js`
- `src/features/bulk-delete/toolbar-controls.js`
- `src/features/bulk-delete/toolbar-progress.js`
- `src/features/bulk-delete/toolbar.js`
- `src/features/folders/actions.js`
- `src/features/folders/badge.js`
- `src/features/folders/chat-row.js`
- `src/features/folders/controller.js`
- `src/features/folders/drag-drop.js`
- `src/features/folders/editor-instructions.js`
- `src/features/folders/editor-location.js`
- `src/features/folders/editor-modal.js`
- `src/features/folders/move-modal.js`
- `src/features/folders/navigation.js`
- `src/features/folders/new-chat.js`
- `src/features/folders/node-renderer.js`
- `src/features/folders/pending-pill.js`
- `src/features/folders/pending-storage.js`
- `src/features/folders/recent-sync.js`
- `src/features/folders/selection.js`
- `src/features/folders/sidebar-mount.js`
- `src/features/folders/store-hierarchy.js`
- `src/features/folders/store-mutations.js`
- `src/features/folders/store.js`
- `src/features/folders/studio-controls.js`
- `src/features/folders/tree-view.js`
- `src/features/fork-chat/controller.js`
- `src/features/github-refresh/capture.js`
- `src/features/github-refresh/codebase-import.js`
- `src/features/github-refresh/controller.js`
- `src/features/github-refresh/modal.js`
- `src/features/github-refresh/store.js`
- `src/features/github-refresh/watcher.js`
- `src/features/handoff/controller.js`
- `src/features/handoff/markdown.js`
- `src/features/handoff/modal.js`
- `src/features/handoff/patch-format.js`
- `src/features/handoff/quick-triggers.js`
- `src/features/handoff/turn-picker.js`
- `src/features/layout-mode/controller.js`
- `src/features/outline/controller.js`
- `src/features/palette/controller.js`
- `src/features/palette/modal.js`
- `src/features/palette/search-index.js`
- `src/features/prompts/controller.js`
- `src/features/prompts/modal.js`
- `src/features/prompts/store.js`
- `src/features/tags/controller.js`
- `src/features/tags/modal.js`
- `src/features/tags/store.js`
- `src/features/token-counter/controller.js`
- `src/features/trash/actions.js`
- `src/features/trash/controller.js`
- `src/features/trash/drag-to-trash.js`
- `src/features/trash/modal-progress.js`
- `src/features/trash/modal-rows.js`
- `src/features/trash/modal.js`
- `src/features/trash/purge-runner.js`
- `src/features/trash/sidebar-entry.js`
- `src/features/trash/store.js`
- `src/features/usage-limits/controller.js`
- `src/features/usage-limits/scraper.js`
- `src/features/usage-limits/silent-refresh.js`
- `src/gemini/conversation-extract.js`
- `src/gemini/conversations.js`
- `src/gemini/deleter-stealth.js`
- `src/gemini/deleter.js`
- `src/gemini/dom-to-markdown.js`
- `src/gemini/file-attach.js`
- `src/gemini/github-import.js`
- `src/gemini/github-selectors.js`
- `src/gemini/overlays.js`
- `src/gemini/prompt-editor.js`
- `src/gemini/routes.js`
- `src/gemini/sidebar.js`
- `src/gemini/transcript.js`
- `src/options/backup-card.js`
- `src/options/gist-card.js`
- `src/options/options-import.css`
- `src/options/options-panels.css`
- `src/options/options.css`
- `src/options/options.html`
- `src/options/options.js`
- `src/options/sync-card.js`
- `src/popup/gist-panel.js`
- `src/popup/github-panel.js`
- `src/popup/popup-controls.css`
- `src/popup/popup.css`
- `src/popup/popup.html`
- `src/popup/popup.js`
- `src/popup/settings-panel.js`
- `src/popup/tab-bridge.js`
- `src/shared/dom.js`
- `src/shared/events.js`
- `src/shared/feedback.js`
- `src/shared/i18n.js`
- `src/shared/icons.js`
- `src/shared/modal.js`
- `src/shared/schema-trash.js`
- `src/shared/schema.js`
- `src/shared/settings.js`
- `src/sync/backup-ops.js`
- `src/sync/backup.js`
- `src/sync/codec.js`
- `src/sync/compression.js`
- `src/sync/engine.js`
- `src/sync/extras.js`
- `src/sync/gist-engine.js`
- `src/sync/merge.js`
- `src/sync/pack.js`
- `src/sync/storage-io.js`
- `tests/run_tests.py`
- `tests/unit.test.mjs`
- `tools/antigravity-patch-watcher.py`
- `tools/build-packages.py`
- `tools/pack-codebase.py`

---
### File: .github/workflows/ci-audit.yml
```yaml
name: CI Audit & Tests

on:
  push:
    branches:
      - main
  pull_request:

jobs:
  audit-and-test:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout repository
        uses: actions/checkout@v4
        with:
          fetch-depth: 2

      - name: Run Groupir audit & test suite
        run: |
          python3 tests/run_tests.py
          node --test tests/unit.test.mjs
```

### File: .github/workflows/gemini-branch.yml
```yaml
name: Update Gemini Codebase Branch

on:
  push:
    branches:
      - main
  workflow_dispatch:

permissions:
  contents: write

concurrency:
  group: gemini-branch-sync
  cancel-in-progress: true

jobs:
  pack-gemini-branch:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout main
        uses: actions/checkout@v4
        with:
          fetch-depth: 2

      - name: Pack text source files into CODEBASE.md and DIFF.md
        run: |
          python3 tools/pack-codebase.py \
            --repo-label "${{ github.repository }}" \
            --branch "${{ github.ref_name }}" \
            --output /tmp/CODEBASE.md \
            --diff-output /tmp/DIFF.md

      - name: Force-update lightweight orphan branch "gemini"
        run: |
          git config user.name "github-actions[bot]"
          git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
          git checkout --orphan gemini
          git rm -rf . >/dev/null 2>&1 || true
          cp /tmp/CODEBASE.md CODEBASE.md
          git add CODEBASE.md
          if [ -f /tmp/DIFF.md ]; then
            cp /tmp/DIFF.md DIFF.md
            git add DIFF.md
          fi
          SHORT_SHA="${GITHUB_SHA::7}"
          git commit -m "Snapshot CODEBASE.md & DIFF.md from main@${SHORT_SHA}"
          git push --force origin gemini
```

### File: .gitignore
```
# Build artifacts (generated locally for AMO / testing)
dist/*.zip
dist/*.xpi

# Local Groupir -> Antigravity patch inbox (never commit user patches)
.agent/inbox/

# Python bytecode
__pycache__/
*.pyc

# OS & editor files
.DS_Store
Thumbs.db
*.swp
*.swo
*~
.vscode/
.idea/
```

### File: LICENSE
```
MIT License

Copyright (c) 2026 blq

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### File: PRIVACY.md
```markdown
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
```

### File: README.md
````markdown
<div align="center">
  <img src="icons/icon-96.png" alt="Groupir Logo" width="84" height="84" />
  <h1>Groupir - Quality of Life for Gemini</h1>
  <p>
    <strong>Groupir</strong> turns Google Gemini (<code>gemini.google.com/app</code>) into a clean, organized workspace with Material 3 folders &amp; subfolders, reversible Trash, silent bulk delete, Send to Antigravity (Brief &amp; Code Patch), GitHub Refresh &amp; Auto-Refresh, and native Browser / GitHub Gist Sync — 100% private, zero data collection.
  </p>
  <p>
    <img src="https://img.shields.io/badge/Firefox-Manifest%20V3-FF7139?logo=firefoxbrowser&logoColor=white" alt="Firefox MV3" />
    <img src="https://img.shields.io/badge/Chrome-Manifest%20V3-4285F4?logo=googlechrome&logoColor=white" alt="Chrome MV3" />
    <img src="https://img.shields.io/badge/Version-1.5.0-0b57d0" alt="Version 1.5.0" />
    <img src="https://img.shields.io/badge/Privacy-Zero%20Data%20Collection-146c2e" alt="Zero Data Collection" />
    <img src="https://img.shields.io/badge/License-MIT-64748b" alt="MIT License" />
  </p>
</div>

---

## Screenshots & Features

### Full Control from the Toolbar Popup
View live tab status (recent, pinned, folders, and Trash counts), toggle multi-select, create folders, open Trash, or adjust every setting and deletion pace directly from the Firefox toolbar popup.

![Groupir Toolbar Popup](docs/screenshots/06-toolbar-popup.png)

---

### Material 3 Folders, Subfolders & Icon Studio
- **Native Light & Dark themes**: blends cleanly into Gemini's sidebar with collapsible **Folders** and **Trash** right above *Recent*.
- **Rich visual customization**: 16 curated colors + custom color wheel, 20 built-in vector icons, 24 quick-pick emojis (plus any custom emoji/character), and 3 badge styles (**Filled**, **Soft**, **Outline**).
- **Up to 3 levels deep & custom ordering**: create, rename, reorder manually (3-zone drag & drop or `Up ↑` / `Down ↓` controls in the editor), toggle **Manual / A → Z / Z → A** sorting, choose your **Sidebar layout** (*Folders · Trash · Recent*, *Folders · Recent · Trash*, or *Recent · Folders · Trash*), optionally hide filed chats from *Recent*, and start new chats (`+`) with local default instructions automatically inherited by subfolders.

<table>
  <tr>
    <td><img src="docs/screenshots/01-folders-sidebar.png" alt="Sidebar Folders and Trash" /></td>
    <td><img src="docs/screenshots/02-folder-editor-modal.png" alt="Folder Editor and Icon Studio" /></td>
  </tr>
  <tr>
    <td align="center"><em>Collapsible Folders &amp; Trash integrated cleanly into Gemini's sidebar</em></td>
    <td align="center"><em>Folder Editor with circular palette, Icon/Emoji studio &amp; local instructions</em></td>
  </tr>
</table>

---

### Multi-Select, Bulk Move & Silent Bulk Delete
- **Sticky selection toolbar** (`Select` button or `Alt + Shift + S`): select conversations and folders with **All / None**, **Invert**, **Load more**, and **`Shift + Click`** range selection.
- **Pinned protection**: pinned conversations are excluded from bulk deletion by default.
- **Move on the fly**: move selected chats into any folder or subfolder — or create a new folder directly from the picker.

<table>
  <tr>
    <td><img src="docs/screenshots/03-multi-select-toolbar.png" alt="Multi-Select Toolbar" /></td>
    <td><img src="docs/screenshots/04-move-to-folder-modal.png" alt="Move to Folder Modal" /></td>
  </tr>
  <tr>
    <td align="center"><em>Multi-select toolbar with range selection &amp; pinned protection</em></td>
    <td align="center"><em>Move conversations modal with nested indentation &amp; instant folder creation</em></td>
  </tr>
</table>

---

### Reversible Trash & Configurable Auto-Purge
- **Safe reversible deletions**: deleted folders and conversations — including via direct **Drag & Drop** onto **Trash** — wait in Trash instead of disappearing immediately.
- **Flexible retention**: switch auto-purge anytime between **30 min**, **1 hour**, **1 day**, or **Manual only**, with live remaining countdowns.
- **1-click Restore & 2-step Empty Trash**: restore individual items (back into their original folder if it still exists) or **Restore all**, or permanently purge quietly in the background.

![Trash Modal in Dark Mode](docs/screenshots/05-trash-modal-dark.png)

---

### Native Firefox Sync, GitHub Gist Sync (PC ↔ Android) & Portable JSON Backups
- **Multi-device Firefox Sync (`browser.storage.sync`)**: automatically syncs folders, local instructions, filed chats, prompts, tags, GitHub links (URL + branch, never tokens), Trash, and settings across Firefox Desktop profiles (with empty-state push protection on fresh install).
- **GitHub Gist Sync (PC ↔ Firefox Android)**: independent toggle in **Sync & Backup** that syncs the exact same LWW + tombstones snapshot to a private **Secret Gist** (`groupir-sync.json`) on your own GitHub account (up to 1 MB, works on Firefox Android where Mozilla does not sync `storage.sync`, and survives full extension uninstalls/reinstalls). Just paste your `Gists: Read & Write` token on each device — Groupir auto-discovers your Gist automatically.
- **Gzip compression, sharding & LWW merge**: compresses payloads with native `CompressionStream`, shards under `7 KB` per key, tracks live `100 KB` quota usage, and resolves multi-device edits with entity-level Last-Write-Wins + 30-day tombstones.
- **Dedicated Sync & Backup page (`options_ui`)**: export portable `.json` backups (with optional Trash inclusion & 30-day reminder), import with **Merge** or **Replace** modes (strictly validated, max `5 MB`), and independently reset local or cloud data.

![Sync and Backup Options Page](docs/screenshots/07-sync-backup-options.png)

---

### Send to Antigravity, Code Patch Loop & Rules / Skills `.md` Bridge
- **1-click Handoff from any discussion**: open **Send to Antigravity** from the floating `✦ Antigravity` button in the bottom-right corner of active chats, the toolbar popup, or `Alt + Shift + H`.
- **Brief or Code Patch mode**: switch between **Brief** (discard drafts, keep decisions) and **Code Patch** (embeds `repo`, `branch`, and `base_sha` YAML frontmatter from the linked GitHub repo + 1-click **Prepare Patch in Gemini** meta-prompt + `groupir-patch-*.md` download).
- **Closed-loop Antigravity Review (Levels 1, 2 & 3)**:
  - **Level 1**: Copy or download structured `groupir-patch-*.md` directly from Gemini.
  - **Level 2**: Drop patches into `.agent/inbox/` and ask Antigravity to audit/apply via `.agent/skills/review-gemini-patch/SKILL.md` (checks git drift against `base_sha`, audits security/architecture, waits for confirmation, then `git push` triggers Groupir's GitHub Auto-Refresh back in Gemini).
  - **Level 3**: Run `python3 tools/antigravity-patch-watcher.py` locally (zero deps, not packaged in AMO `.zip`) to auto-route `~/Downloads/groupir-patch-*.md` into `.agent/inbox/` and optionally open an Antigravity review conversation via `ConversationService/CreateConversation`.
- **Folder Instructions ↔ Antigravity Rules / Skills**: import `.md` rules/skills or export folder instructions as `.agent/rules/<slug>.md` or `SKILL.md` directly from the Folder Editor.

![Send to Antigravity Handoff Modal](docs/screenshots/08-send-to-antigravity.png)

---

### GitHub Refresh & Auto-Refresh on Push
- **1-click refresh next to Antigravity**: refresh your linked GitHub repository from the floating `↻ GitHub` pill next to `✦ Antigravity`, or view, edit, and clear the remembered repository URL directly in the toolbar popup.
- **100% untruncated `CODEBASE.md` import (`gemini` branch + 130 KB auto-chunking)**: `.github/workflows/gemini-branch.yml` runs `tools/pack-codebase.py` on every push to `main` to maintain a single-file orphan `gemini` branch (`CODEBASE.md`, zero PNGs/binaries). When GitHub permissions are enabled, Groupir fetches `CODEBASE.md` directly via `api.github.com`, splits it cleanly along `### File:` boundaries into `<= 130 KB` parts (`CODEBASE-1.md`, `CODEBASE-2.md`, …), and attaches all parts in one `DataTransfer` so Gemini reads 100% of every file without truncation (or falls back to Gemini's native *Import code* flow for repositories without `CODEBASE.md`).
- **Automatic repo capture**: manually importing a repository through Gemini's native `+ → Import code` dialog automatically saves the GitHub link for the active conversation and its folder.
- **Optional Auto-Refresh on Push**: enable **Auto-refresh on push** in the toolbar popup to detect new commits via `api.github.com` ETag checks (`304 Not Modified` uses zero quota) on tab focus and every 45 seconds.
- **Private repositories (optional)**: create a free GitHub Fine-grained Personal Access Token with **Contents: Read-only** (plus GitHub's required **Metadata: Read-only**) and paste it in the popup — stored locally only, never synced or exported.

![GitHub Refresh Link Modal](docs/screenshots/09-github-refresh-modal.png)

---

### Quick Search, Command Palette, Prompt Library, Tags & Live Token Counter
- **Command Palette (`Alt + Shift + K`)**: instantly search across all **folders**, **filed chats** (even when hidden from *Recent*), **Recent chats**, **`#tags`**, **prompt snippets**, and **quick actions** with full `↑`/`↓`/`Enter` keyboard navigation.
- **Prompt Snippets Library (`Alt + Shift + P`)**: save, edit, categorize, and insert reusable prompt templates in 1 click (synced across devices via Firefox Sync, with 4 built-in developer starters).
- **Cross-Folder Chat Tags (`Alt + Shift + T`)**: attach multiple `#tags` (`#bug`, `#archi`, `#todo`, `#review`, `#spec`, custom tags) to any conversation and filter across folders directly from the Command Palette.
- **Jump to Turn (`Alt + Shift + O` or dock `≡` button)**: floating outline of every user prompt in the active discussion — click any turn to smoothly scroll directly to it with a subtle highlight pulse.
- **Live Token Counter & Usage Limits (`5h` / `7d`)**: harmonized Material 3 bottom-right dock pairing live `5h` and `7d` usage gauges (auto-synced from `gemini.google.com/usage` via a short-lived background tab every 10 min / 3 min post-prompt on desktop) with estimated draft + chat tokens (both toggleable in the popup).
- **Fork / Continue in a fresh chat (`Alt + Shift + F` or `⑂` dock button)**: when a discussion gets heavy, generate a clean Markdown continuation brief in 1 click, open a fresh chat directly in the same folder, carry over the linked GitHub repo, and pre-fill the prompt box.
- **Customizable Reading Width (Wide / Full) & Zen Mode (`Alt + Shift + Z`)**: expand Gemini's chat column (`Standard`, `Wide`, or `Full width`) so wide code blocks and tables never get cramped, and toggle distraction-free **Zen Mode** anytime.
- **Diff-Only GitHub Refresh (`DIFF.md`)**: on subsequent refreshes inside the same Gemini chat, Groupir automatically fetches `DIFF.md` (`HEAD~1..HEAD`, typically 2–15 KB instead of ~600 KB) to save ~95% of tokens (`Alt + Click` on `↻ GitHub` forces a full `CODEBASE.md` snapshot anytime).
- **Native EN / FR Localization (`_locales/`) & 30-Day Backup Reminder**: automatically adapts extension UI labels to Firefox's language (`en` / `fr`), syncs GitHub links (URL + branch, never your local PAT), prompts, and tags via Firefox Sync, and nudges you in the popup when no JSON backup has been exported in 30+ days.

<table>
  <tr>
    <td><img src="docs/screenshots/10-command-palette.png" alt="Quick Search and Command Palette" /></td>
    <td><img src="docs/screenshots/11-prompt-library.png" alt="Prompt Snippets Library" /></td>
  </tr>
  <tr>
    <td align="center"><em>Command Palette (Alt+Shift+K) across folders, #tags, prompts &amp; actions</em></td>
    <td align="center"><em>Prompt Library (Alt+Shift+P) with 1-click insert &amp; Firefox Sync</em></td>
  </tr>
</table>

---

## Keyboard Shortcuts

| Shortcut | Action |
| :--- | :--- |
| `Alt + Shift + K` | Open **Quick Search & Command Palette** (folders, chats, `#tags`, prompts, actions) |
| `Alt + Shift + P` | Open **Prompt Snippets Library** |
| `Alt + Shift + T` | Manage **`#tags`** on the active conversation |
| `Alt + Shift + O` | Toggle **Jump to Turn** chat outline |
| `Alt + Shift + F` | **Fork / Continue in a fresh chat** (same folder & GitHub repo) |
| `Alt + Shift + Z` | Toggle **Zen Mode** (hide sidebar & distractions) |
| `Alt + Shift + S` | Toggle Multi-Select mode |
| `Alt + Shift + H` | Open **Send to Antigravity** Markdown handoff modal |
| `Shift + Click` | Select a range of conversations (or edit GitHub link on `↻ GitHub`) |
| `Alt + Click` on `↻ GitHub` | Force full `CODEBASE.md` snapshot instead of Diff-Only `DIFF.md` |
| `Ctrl / Cmd + Click` (or Middle-Click) | Open a filed conversation in a new tab |
| `Esc` | Close active modal/palette or exit Multi-Select mode |

---

## Privacy & Security

- **Zero data collection**: declares `data_collection_permissions: { required: ["none"] }`.
- **Zero third-party dependencies & opt-in network only**: 100% plain JavaScript, CSS, and HTML — no bundler, no analytics, and zero third-party network calls by default. Only if you explicitly enable **GitHub Auto-Refresh** or **GitHub Gist Sync**, the browser requests `optional_host_permissions` for `https://api.github.com/*` directly from your browser's background script.
- **Minimal permissions & strict CSP**: only `storage` and `activeTab` required at install, explicit strict `content_security_policy` (`default-src 'self'; connect-src 'self' https://api.github.com;`) on extension pages, and content scripts strictly scoped to `https://gemini.google.com/*` (active on `/app`, `/gem/*`, `/u/*`, and `/usage`).
- **Hardened DOM & isolated storage**: zero `innerHTML`/`eval`, `Object.create(null)` safe maps, `event.isTrusted` input guards, streaming 2 MiB decompression cap, and local-only GitHub tokens read exclusively in the background script (never synced, backed up, or read by `gemini.google.com` content scripts).

---

## Installation

### From Mozilla Add-ons (Firefox)
Install the signed extension directly from **addons.mozilla.org** (Firefox `>= 140.0`, Firefox Android `>= 142.0`), then open or reload `https://gemini.google.com/app`.

### From Chrome Web Store (Chrome / Chromium)
Install directly from the **Chrome Web Store** (or load the unpacked `dist/groupir-v1.5.0-chrome.zip` archive via `chrome://extensions` with **Developer mode** enabled), then open or reload `https://gemini.google.com/app`.

### Local Development / Testing (Firefox)
1. Open `about:debugging#/runtime/this-firefox` in Firefox.
2. Click **Load Temporary Add-on…**.
3. Select `manifest.json` at the root of this repository.
4. Open (or reload with `Ctrl + Shift + R`) `https://gemini.google.com/app`.

---

## Package for Firefox (AMO) & Chrome Web Store

```bash
python3 tools/build-packages.py
```

This generates both release archives in `dist/` (containing only `manifest.json`, `_locales/`, `icons/`, and `src/` — `docs/`, `.agent/`, `.github/`, `tests/`, and `tools/` are excluded):
- **Firefox (AMO)**: `dist/groupir-v1.5.0-firefox.zip` (and `.xpi`) — with `browser_specific_settings` and `background.scripts`.
- **Chrome (Chrome Web Store)**: `dist/groupir-v1.5.0-chrome.zip` — with `background.service_worker` (`src/background/service-worker.js`) and no Gecko-only keys.

### Run Automated Tests & Security Audit
```bash
python3 tests/run_tests.py
node --test tests/unit.test.mjs
```

---

## Changelog

- **`v1.5.0`**: **360° Forensic Hardening, Chrome/AMO Store Readiness & Zero-Dep Unit Test Suite** — renamed to *"Groupir - Quality of Life for Gemini"* (Chrome Web Store brand compliance) with `16×16`/`32×32` icons and `minimum_chrome_version: "102"`; fixed **Command Palette**, **Fork Chat**, **Send to Antigravity**, **Drag-to-Trash**, **Jump to Turn** (`--rgi-surface-elevated`), and **Prompt Library** (`UI_ICONS.edit`); fixed `permissions.onAdded` intent routing (Gist Sync vs Auto-Refresh); isolated `GIST_TOKEN` strictly in background (`RGI_GIST_STATUS`) and hardened Chrome MV3 `usage-refresh.js` (`sender.url` + merged `storage.session`); added cross-tab `navigator.locks` + post-RTT re-read, full tombstones & `storage.onChanged` for Prompts/Tags/GitHub Links, Folders↔Trash split-brain reconciliation, `u/0 → default` + Gemini Gems (`/gem/<id>/<convId>`) support, 7800 B surrogate-safe sync chunking, complete Backup & *Clear local*; eliminated streaming `MutationObserver` storms & `/usage` background-tab full bootstrap; added responsive Firefox Android layout (`@media` dock/modales/touch actions + honest local-only Firefox Sync notice), WCAG contrasts, centralized modal `Escape`/focus-trap, Quill `<p>` editor injection, multi-language `/usage` + GitHub Import, KaTeX/nested-list Markdown fixes, hardened Python companion tools, expanded EN/FR i18n, and added `tests/unit.test.mjs` (`12/12` `node --test` checks) + CSS/icon/250-line CI guards.
- **`v1.4.2`**: 360° audit polish — preserved device-local `enableGithubAutoRefresh` and `zenMode` across Sync merges (`src/sync/pack.js`, `src/sync/merge.js`), trimmed `src/gemini/deleter-stealth.js` under 250 lines (`0` files > 249 lines codebase-wide), and relaxed SPA route polling from `800 ms` to `1500 ms` for lighter battery usage on Firefox Android.
- **`v1.4.1`**: Fixed Trash permanent purge & bulk delete on Gemini's new `gds-sidenav-list` DOM — resolved `querySelector` tree-order trap in `findActionsMenuButton()` (`src/gemini/conversations.js`) that matched the outer `[data-test-id="actions-menu-button"]` wrapper instead of the inner `<button class="mat-mdc-menu-trigger" aria-haspopup="menu">`.
- **`v1.4.0`**: **Fork / Continue in a fresh chat** (`Alt + Shift + F`, `⑂` dock button — summarizes context, opens a fresh chat in the same folder, carries over the linked GitHub repo, and pre-fills the prompt), **Wide Mode (Standard / Wide / Full width) + Zen Mode** (`Alt + Shift + Z`), and **fixed Trash permanent purge on Gemini's new `gds-sidenav-list` DOM** (`button.mat-mdc-menu-trigger[aria-haspopup="menu"]`, instant stealth row box, clean `.click()` trigger, and `.cdk-overlay-container` / `:popover-open` menu scanning).
- **`v1.3.8`**: **Full 10-domain audit fixes & Popup Sync/Backup redesign** — separated **Sync** (conditional controls shown only when toggled on) and **Backup & Import** into independent popup sections, added `Usage limits (5h / 7d)` popup toggle (`showUsageLimits`), hardened Chrome MV3 Service Worker tab tracking (`storage.session`), wired all 13 missing `data-i18n` keys + CI unused-locale guard, aligned `tab-bridge.js` Gemini URL detection, and added keyboard focus trap + focus restore to all modals (`0` files over 250 lines).
- **`v1.3.7`**: Fixed Trash permanent purge reliability (`ensureSidebarExpanded()` in `src/gemini/deleter.js` for collapsed/mobile sidebars, real bounding box on `.rgi-row-pending-delete.rgi-force-actions` in `src/content/styles/stealth.css`, explicit error reasons in `purge-runner.js`), and refreshed all 11 showcase screenshots with the unified `v1.3.7` bottom-right dual-gauge dock.
- **`v1.3.6`**: Automatic **Usage Limits** refresh without keeping `/usage` open (`src/background/usage-refresh.js` opens a silent inactive tab, captures live `5h` & `7d` percentages, and auto-closes immediately — zero extra permissions, works on Firefox & Chrome MV3).
- **`v1.3.5`**: **Unified Material 3 bottom-right dock** — harmonized equal-width, equal-height (`34 px`) telemetry bar (inline `5h` & `7d` progress gauges + live token counter) stacked cleanly above a segmented action bar (`≡ | ↻ GitHub | ✦ Antigravity`), plus modular split of `src/features/usage-limits/` (`scraper.js`, `silent-refresh.js`, `controller.js`).
- **`v1.3.4`**: Real-time **Usage Limits** auto-refresh via silent same-origin `/usage` iframe (on load, 6s after each prompt, every 5 min, and on click), normalized `u/0` ↔ `default` account key matching, and resilient `% used` fallback parser.
- **`v1.3.3`**: Added **Usage Limits pill** (`src/features/usage-limits/`) in the bottom-right corner — automatically captures your official 5h & weekly percentages and reset times from `gemini.google.com/usage` (EN/FR), syncs live across open Gemini tabs, and opens `/usage` in 1 click to refresh.
- **`v1.3.2`**: Fixed folder collapse/expand becoming unresponsive after a single click (live `store.getFolderById()` / `ctrl.store.state` lookup after `storage.onChanged`), broadened `content_scripts` match to `https://gemini.google.com/*` so landing URLs with query params always activate, and isolated feature startup with `safeInit()` + delayed sidebar sync pass.
- **`v1.3.1`**: Dynamic browser Sync branding (*Firefox Sync* on Firefox / *Chrome Sync* on Chrome via `src/shared/i18n.js`), added `PRIVACY.md` for Chrome Web Store & AMO, updated `README.md` for dual Firefox/Chrome installation & packaging, and refreshed all 11 showcase screenshots.
- **`v1.3.0`**: **Chrome Web Store (MV3) support** (`src/background/service-worker.js`, dual Firefox/Chrome packaging via `tools/build-packages.py`, Chrome-compatible `sendResponse` message bridge) + fixed sidebar scroll jumping back up at the bottom of Recent in multi-select mode (`preserveSidebarScroll()`, atomic skip-when-unchanged rendering, `overflow-anchor: none`, and `mousedown` focus guard).
- **`v1.2.2`**: Modular refactoring — extracted `src/features/github-refresh/codebase-import.js`, deduplicated `hasAnyUserData()` into `src/sync/extras.js`, refreshed all 11 showcase screenshots, and updated the architecture tree in `README.md`.
- **`v1.2.1`**: Added **GitHub Gist Sync (PC ↔ Android)** toggle, local token input, and `Gist Sync now` button directly inside the toolbar popup (`src/popup/gist-panel.js`) so users can discover and configure it without opening the Options page.
- **`v1.2.0`**:
  - **GitHub Gist Sync (PC ↔ Firefox Android)**: added independent **GitHub Gist Sync** backend (`src/background/gist-sync.js`, `src/sync/gist-engine.js`, `src/options/gist-card.js`) using a private Secret Gist (`groupir-sync.json`) on your own GitHub account via `api.github.com/gists` (zero extra permissions, up to 1 MB, auto-discovers existing Gist on Android, survives extension uninstalls, and coexists cleanly with Firefox Sync using the same LWW + tombstones merge engine).
- **`v1.1.0`**:
  - **Prompt Snippets Library (`Alt + Shift + P`)**: create, edit, filter, and 1-click insert reusable prompt templates (`src/features/prompts/`), synced via Firefox Sync and searchable in the Command Palette.
  - **Cross-Folder Chat Tags (`Alt + Shift + T`)**: attach multiple `#tags` to any conversation (`src/features/tags/`) and filter by `#tag` across all folders in the Command Palette.
  - **Live Token Counter**: subtle floating pill estimating tokens for both the draft prompt and active conversation (`src/features/token-counter/`), toggleable in the popup.
  - **Expanded Firefox Sync & 30-Day JSON Backup Reminder**: syncs GitHub repo links (URL + branch only — PAT stays 100% local), prompts, and tags via `src/sync/extras.js`, plus a subtle popup nudge when no JSON backup has been exported in 30+ days.
  - **Native WebExtensions i18n (`_locales/en` & `_locales/fr`)**: automatic English / French localization for extension metadata, popup, and options page via `src/shared/i18n.js`.
- **`v1.0.0`**:
  - **Quick Search & Command Palette (`Alt + Shift + K`)**: instant fuzzy search across folders, filed chats (even when hidden from *Recent*), recent chats, and extension actions (`src/features/palette/`).
  - **Jump to Turn Chat Outline (`Alt + Shift + O` + dock `≡` button)**: floating outline of user prompts in the active chat with smooth scroll & highlight pulse (`src/features/outline/`).
  - **Diff-Only GitHub Refresh (`DIFF.md`)**: `tools/pack-codebase.py` and `.github/workflows/gemini-branch.yml` now also publish `DIFF.md` (`HEAD~1..HEAD`); subsequent refreshes in the same Gemini chat automatically attach `DIFF.md` to save ~95% tokens (`Alt + Click` forces full `CODEBASE.md`).
  - **Automated Test Suite & CI**: added `tests/run_tests.py` and `.github/workflows/ci-audit.yml` to verify manifest/CSP, zero orphan/missing refs, security invariants, `pack-codebase.py`, and `antigravity-patch-watcher.py` on every push.
- **`v0.9.1`**: Prevented Firefox Sync (`src/sync/engine.js`) from pushing an empty local state (`0` folders/chats/trash) into an empty `storage.sync` on fresh install or reinstall, protecting cloud data until Firefox Sync completes its initial pull.
- **`v0.9.0`**:
  - **100% Untruncated Codebase Import (Auto-Chunking at 130 KB)**: `file-attach.js` automatically splits large `CODEBASE.md` snapshots cleanly along `### File:` boundaries into `<= 130 KB` chunks (`CODEBASE-1.md`, `CODEBASE-2.md`, …) and attaches all parts in a single `DataTransfer` so Gemini reads 100% of every file without hitting its ~150 KB per-file truncation ceiling.
- **`v0.8.9`**: Added `connect-src 'self' https://api.github.com;` to `content_security_policy.extension_pages` in `manifest.json` so Firefox MV3 allows background `fetch()` calls to `api.github.com` for both `CODEBASE.md` direct import and ETag auto-refresh on push.
- **`v0.8.8`**: Auto-detects `CODEBASE.md` on the `gemini` branch even when linked to the base repo URL, adds full-page `document.body` drop target in `file-attach.js`, and stops falling back to Gemini's ZIP connector when `api.github.com` permission is missing or a fetch error occurs.
- **`v0.8.7`**: Direct `CODEBASE.md` fetch via `api.github.com/repos/<owner>/<repo>/contents/CODEBASE.md?ref=<branch>` (zero redirects, zero ZIP, zero extra permissions) — attaches `CODEBASE.md` directly to Gemini's prompt (or downloads it in 1 click if DOM drop is blocked), with automatic fallback to Gemini's native GitHub import for repos without `CODEBASE.md`.
- **`v0.8.6`**:
  - **Lightweight `gemini` Branch Workflow (Full Code Readability)**: added `tools/pack-codebase.py` and `.github/workflows/gemini-branch.yml` to automatically maintain a single-file orphan `gemini` branch (`CODEBASE.md`, zero PNGs/binaries) on every push to `main` so Gemini's native GitHub connector reads 100% of the code.
  - **Cleaned Extension Surface**: removed experimental in-browser zipball unpacking (`zip-unpack.js`, `file-attach.js`, `codeload.github.com` host permission) — extension stays strictly scoped to `optional_host_permissions: ["https://api.github.com/*"]`.
- **`v0.8.0`**:
  - **Gemini ↔ Antigravity Code Patch Loop (Levels 1, 2 & 3)**:
    - **Level 1 (Groupir UI)**: added **Brief / Code Patch** toggle in *Send to Antigravity*, **Prepare Patch in Gemini** meta-prompt, automatic Git YAML frontmatter (`repo`, `branch`, `base_sha`, `chat_url`), and standardized `groupir-patch-*.md` downloads.
    - **Level 2 (Antigravity Skill & Inbox)**: added `.agent/skills/review-gemini-patch/SKILL.md` (checks git drift against `base_sha`, audits security & modularity, waits for confirmation before applying) and `.gitignore` rule for `.agent/inbox/`.
    - **Level 3 (Local Watcher)**: added zero-dependency `tools/antigravity-patch-watcher.py` (excluded from AMO `.zip`) to auto-route `~/Downloads/groupir-patch-*.md` into `.agent/inbox/` and optionally start a local Antigravity review conversation via `ConversationService`.
- **`v0.7.9`**:
  - **Deep Modular Refactoring**: split all 20 remaining files over 250 lines (16 JS modules + 4 CSS stylesheets) into focused single-responsibility modules (113 packaged files: 88 JS, 19 CSS, max 255 lines).
- **`v0.7.7`**:
  - **Reliable automatic GitHub dialog submission**: waits for Angular Material `Importer` button readiness (`disabled` + `aria-disabled` + `.mat-mdc-button-disabled`) with retry + `Enter` fallback so the dialog submits and closes automatically.
  - **Streamlined UI & Popup Repo Manager**: removed the `↻` button from sidebar folder rows (keeping only the bottom-right `↻ GitHub` floating pill), and added a **Linked repository (active chat)** viewer/editor in the toolbar popup to inspect, update, or clear the remembered GitHub URL.
- **`v0.7.6`**: Fixed Gemini GitHub Refresh DOM automation for the single-row prompt composer (`+` button geometric + multilingual detection, nested **More imports / Plus d'importations** submenu navigation, and `/tree/<branch>` URL formatting for Gemini's single-input dialog).
- **`v0.7.5`**: Fixed Firefox `permissions.request()` user-gesture handling when toggling **GitHub Auto-Refresh** (synchronous invocation + `permissions.onAdded` persistence in background script so the setting stays enabled even if Firefox closes the popup for the permission prompt).
- **`v0.7.4`**: Added **GitHub Refresh & Auto-Refresh on Push**:
  - 1-click `↻` refresh button next to each folder and `↻ GitHub` pill next to the floating `✦ Antigravity` button (automates Gemini's native *Import code* flow in EN/FR, with automatic capture of manually imported repos).
  - Optional **Auto-refresh on push** in the toolbar popup (`optional_host_permissions` for `https://api.github.com/*` only when enabled): checks latest commit SHA on tab focus & every 45 s using ETag (`304 Not Modified` uses zero quota), with local-only read-only PAT support for private repositories.
- **`v0.7.3`**: Streamlined **Send to Antigravity** triggers — kept only the floating bottom-right `✦ Antigravity` chat button, the toolbar popup action, and `Alt + Shift + H` (removed redundant sidebar & Folders header triggers), and refreshed all project showcase screenshots.
- **`v0.7.2`**:
  - **Full Modular Refactoring**: split all large modules into single-responsibility files (86 packaged files: 65 JS, 15 CSS, 0 files over 350 lines).
  - **Security Hardening**: streaming 2 MiB decompression ceiling against gzip bombs, pre-read 256 KB `.md` file size guard, entity sanitization caps, `noopener,noreferrer` new-tab navigation, `on*` attribute guard in `el()`, and explicit strict `content_security_policy.extension_pages`.
- **`v0.7.1`**:
  - **Folder Ordering, Alphabetical Sort & Sidebar Layout**: 3-zone vertical drag & drop (reorder above/below or nest inside) + `Up ↑` / `Down ↓` buttons in Folder Editor, 1-click **Manual / A → Z / Z → A** sort toggle in the Folders header (synced via Firefox Sync), and configurable **Sidebar layout** (*Folders · Trash · Recent*, *Folders · Recent · Trash*, *Recent · Folders · Trash*).
  - **Bulk Deletion Anti-Freeze & Speed Overhaul**: pauses all sidebar MutationObservers during active bulk deletes/purges, replaces full-sidebar polling with O(1) `!rowEl.isConnected` checks & fast-path action lookup, adds surgical non-blocking progress updates with **Pause / Resume**, rolling **ETA**, batched Trash saves, and a **Turbo (150 ms)** pace option.
  - **Direct « Send to Antigravity » Shortcut**: subtle floating `✦ Antigravity` button in the bottom-right corner of active Gemini discussions (alongside the toolbar popup action and `Alt + Shift + H`).
- **`v0.7.0`**: Added **Antigravity Integration** (100% local, zero extra permissions):
  - **Send to Antigravity** (`Alt + Shift + H`, sidebar sparkle button & popup action): clean DOM-to-Markdown transcript extractor with draft filtering (**Final response**, **Last exchange**, **Pick turns**, **Full chat**), **Consolidate in Gemini** meta-prompt helper, live editable preview with token/size counter, 1-click Copy and `.md` download.
  - **Folder Instructions ↔ Antigravity Rules / Skills**: import `.md` rules/skills (auto-stripping YAML frontmatter) and export folder instructions as `.agent/rules/<slug>.md` or `SKILL.md` directly inside the Folder Editor.
- **`v0.6.5`**: Fixed opening conversations filed inside folders when *Hide filed chats from Recent* is enabled (off-screen SPA click + verified URL navigation fallback, removed redundant DOM re-render on click, added `Ctrl/Cmd + Click` & middle-click to open in a new tab).
- **`v0.6.4`**: Standardized extension title to `Groupir - Gemini Quality of Life` across manifest, popup, README, and `.xpi`/`.zip` archives.
- **`v0.6.3`**: Rebranded to **Groupir**, added direct **Drag & Drop to Trash** (for both conversations and folders), visibility-guarded SPA route watcher, extracted `recent-sync.js`, and fixed startup settings sync listener order.
- **`v0.6.2`**: Unified Material 3 design across Folders sidebar, Folder Editor, Move modal, Trash, and Bulk Delete; factorized shared `src/shared/modal.js` and `overlays.css`; idle transparent surface for Folders & Trash cards.
- **`v0.6.1`**: Clean modular refactoring (`src/shared/schema.js` single source of truth, dedicated `src/sync/` layer, split `gemini/`, `trash/`, `folders/`, and `bulk-delete/` modules).
- **`v0.6.0`**: Added native **Firefox Sync** (`gzip` + `< 7 KB` sharding + LWW merge with 30-day tombstones) and dedicated **Sync & Backup** options page with JSON Export/Import.

---

## Project Architecture

```text
Groupir/
├── manifest.json                     # Firefox Manifest V3 (gecko >= 140, gecko_android >= 142)
├── _locales/                         # Native WebExtensions i18n (en, fr)
├── LICENSE                           # MIT License
├── PRIVACY.md                        # Privacy Policy (AMO & Chrome Web Store)
├── icons/                            # PNG icons (48, 96, 128)
├── docs/screenshots/                 # README & AMO showcase screenshots (not packaged in .zip)
├── .agent/skills/review-gemini-patch/# Antigravity skill for auditing & applying Gemini patches (not packaged)
├── .github/workflows/                # GitHub Actions (not packaged in .zip)
│   ├── ci-audit.yml                  # Automated test & security audit on push / PR
│   └── gemini-branch.yml             # Auto-generates orphan "gemini" branch (CODEBASE.md + DIFF.md)
├── tests/                            # Automated verification suite (not packaged in .zip)
│   └── run_tests.py                  # Zero-dependency manifest, security, & tooling test runner
├── tools/                            # Local companion scripts (not packaged in .zip)
│   ├── antigravity-patch-watcher.py  # Level 3 watcher: ~/Downloads -> .agent/inbox/ -> Antigravity API
│   ├── build-packages.py             # Dual-target release packager (Firefox AMO + Chrome Web Store)
│   └── pack-codebase.py              # Packs text source files into a single CODEBASE.md snapshot
└── src/
    ├── background/                   # MV3 background scripts (Firefox scripts + Chrome service worker)
    │   ├── service-worker.js         # Chrome MV3 service worker entrypoint (importScripts)
    │   ├── github-poller.js          # Opt-in ETag commit checker & CODEBASE.md / DIFF.md fetcher
    │   ├── gist-sync.js              # Private GitHub Gist Sync client (cross-browser & Android)
    │   └── usage-refresh.js          # Auto-closing background /usage tab refresher (zero extra perms)
    ├── shared/                       # Reusable primitives & canonical data schemas
    │   ├── settings.js               # Persistent preferences (browser.storage.local)
    │   ├── i18n.js                   # Native WebExtensions EN/FR localization helper
    │   ├── icons.js                  # Shared SVG paths, color/icon catalogs & visual validators
    │   ├── dom.js                    # Safe DOM builders, canonicalKey, safe maps & logging
    │   ├── events.js                 # Async sleep, waitFor, mutation check, hover & robustClick
    │   ├── feedback.js               # Light/dark theme sync & Material 3 Toast notifications
    │   ├── modal.js                  # Shared Material 3 modal shell & header builder
    │   ├── schema.js                 # Storage keys, tombstones & folder account sanitizer
    │   └── schema-trash.js           # Trash account sanitizer & empty-account factory
    ├── sync/                         # Firefox Sync, GitHub Gist Sync & Portable JSON Backup layer
    │   ├── compression.js            # UTF-8 byte counter, FNV-1a hash, chunked Base64 & native gzip
    │   ├── extras.js                 # Prompts, tags, GitHub links sync & hasAnyUserData helper
    │   ├── merge.js                  # Entity-level LWW + 30-day tombstones merge engine
    │   ├── pack.js                   # Compact array serialization for sync payloads
    │   ├── codec.js                  # < 7 KB chunk sharding, gzip packing & quota checks
    │   ├── backup.js                 # Portable JSON backup serializer & strict validator (max 5 MB)
    │   ├── storage-io.js             # Local/sync storage read, write, quota & clear helpers
    │   ├── backup-ops.js             # Local summary, JSON export/parse/import mixin
    │   ├── engine.js                 # Firefox Sync orchestrator (storage.sync <-> storage.local)
    │   └── gist-engine.js            # GitHub Gist Sync orchestrator (PC <-> Android)
    ├── gemini/                       # Gemini DOM adapter layer (only layer with site selectors)
    │   ├── routes.js                 # URL/account parsing, ownership & clean text helpers
    │   ├── sidebar.js                # Sidebar root, vertical mount, scroller & load-more
    │   ├── conversation-extract.js   # Conversation key/title/pinned extraction helpers
    │   ├── conversations.js          # Sidebar row scan, action lookup & row matching
    │   ├── prompt-editor.js          # Prompt composer lookup, pre-fill & submit helpers
    │   ├── overlays.js               # Overlay menus, dialogs & new-chat button helpers
    │   ├── dom-to-markdown.js        # Clean HTML-to-Markdown serializer for chat turns
    │   ├── transcript.js             # Active Gemini conversation turn extractor
    │   ├── github-selectors.js       # Multilingual "+" button, submenu & import dialog selectors
    │   ├── github-import.js          # Gemini native GitHub code import automation (EN/FR)
    │   ├── file-attach.js            # Direct CODEBASE.md attachment with 130 KB auto-chunking
    │   ├── deleter-stealth.js        # Stealth overlay suppression & single-chat DOM deleter
    │   └── deleter.js                # Bulk deletion runner (Pause/Resume, ETA, abort)
    ├── features/
    │   ├── trash/                    # Trash & Auto-Purge feature (30m / 1h / 1d / manual)
    │   │   ├── store.js              # Account-scoped trash storage, tombstones & expiry queries
    │   │   ├── purge-runner.js       # Auto-purge scheduler & stealth background purge runner
    │   │   ├── modal-rows.js         # Trashed folder/chat rows, empty state & load-more hint
    │   │   ├── modal-progress.js     # Inline purge progress bar & 2-step Empty Trash controls
    │   │   ├── modal.js              # Trash modal shell & policy selector
    │   │   ├── drag-to-trash.js      # Drag & drop target for trashing folders/chats
    │   │   ├── sidebar-entry.js      # Sidebar Trash trigger & layout mount
    │   │   ├── actions.js            # Move to Trash, restore folder/chat/all workflows
    │   │   └── controller.js         # Lifecycle coordinator, observer & settings
    │   ├── folders/                  # Material 3 Folders & Subfolders feature
    │   │   ├── store-hierarchy.js    # Tree queries, depth checks, sorting & inheritance
    │   │   ├── store-mutations.js    # Folder CRUD, manual reorder & chat assignment
    │   │   ├── store.js              # Core FoldersStore persistence & account state
    │   │   ├── badge.js              # Rounded-square badge renderer (Filled/Soft/Outline)
    │   │   ├── pending-pill.js       # Floating pending new-chat-in-folder pill UI
    │   │   ├── pending-storage.js    # Pending new-chat session persistence & URL matching
    │   │   ├── new-chat.js           # "+" new chat in folder, local instructions & auto-filing
    │   │   ├── drag-drop.js          # 3-zone vertical folder reorder & chat drag-and-drop
    │   │   ├── recent-sync.js        # Recent list sync (hide filed chats / pill badges / drag)
    │   │   ├── sidebar-mount.js      # Sidebar layout mounting & Folders header controls
    │   │   ├── chat-row.js           # Filed conversation row renderer & hover actions
    │   │   ├── node-renderer.js      # Recursive folder rows & hover actions
    │   │   ├── tree-view.js          # FoldersTreeView coordinator
    │   │   ├── studio-controls.js    # Color picker & Icon/Emoji/Style studio controls
    │   │   ├── editor-location.js    # Parent folder picker & sibling Up/Down ordering
    │   │   ├── editor-instructions.js# Local instructions textarea & Rule/Skill .md chips
    │   │   ├── editor-modal.js       # Create/Edit folder modal shell
    │   │   ├── move-modal.js         # Move selected conversations to folder picker
    │   │   ├── navigation.js         # Filed conversation SPA click & fallback navigation
    │   │   ├── selection.js          # Folder & filed-chat multi-select state helpers
    │   │   ├── actions.js            # Reorder, sort, move, assign, unfile & delete flows
    │   │   └── controller.js         # Lifecycle coordinator & public API
    │   ├── bulk-delete/              # Multi-select & Silent Bulk Delete feature
    │   │   ├── row-selection.js      # Sidebar row checkboxes, Shift+Click & row cleanup
    │   │   ├── sidebar-trigger.js    # Sidebar "Select" trigger next to Recent
    │   │   ├── toolbar-progress.js   # Non-blocking progress bar, Pause/Resume/Stop & ETA
    │   │   ├── toolbar-controls.js   # Toolbar action buttons & button state synchronization
    │   │   ├── toolbar.js            # Sticky Selection Toolbar shell
    │   │   ├── input-guards.js       # Capture-phase click/drag guards & keyboard shortcuts
    │   │   ├── confirm-modal.js      # Scrollable confirmation modal (Trash vs Direct mode)
    │   │   ├── executor.js           # Trash soft-delete & permanent stealth deletion runners
    │   │   ├── load-more.js          # Progressive "Load more" history scroller
    │   │   └── controller.js         # Selection state coordinator & public API
    │   ├── handoff/                  # Antigravity Markdown Handoff, Code Patch & Rules/Skills bridge
    │   │   ├── markdown.js           # Handoff brief, Rule/Skill .md formatters & parser
    │   │   ├── patch-format.js       # Code Patch YAML frontmatter, Prepare Patch prompt & filenames
    │   │   ├── turn-picker.js        # Scope tabs, Brief/Code Patch mode row, clipboard & turn picker
    │   │   ├── modal.js              # Material 3 Handoff modal (preview, copy, download)
    │   │   ├── quick-triggers.js     # Floating bottom-right dock (GitHub Refresh + Antigravity)
    │   │   └── controller.js         # Lifecycle, Alt+Shift+H shortcut & consolidation helper
    │   ├── github-refresh/           # 1-click GitHub Refresh (CODEBASE.md / DIFF.md) & Auto-Refresh
    │   │   ├── store.js              # Account-scoped repo links, folder inheritance & SHA/ETag state
    │   │   ├── watcher.js            # Tab-focus & 45 s ETag commit watcher
    │   │   ├── capture.js            # Native Gemini GitHub import dialog auto-capture
    │   │   ├── modal.js              # Material 3 GitHub repository URL & branch modal
    │   │   ├── codebase-import.js    # Direct CODEBASE.md / DIFF.md fetch & attachment flow
    │   │   └── controller.js         # Manual, Diff-Only & auto refresh coordinator
    │   ├── palette/                  # Quick Search & Command Palette (Alt+Shift+K)
    │   │   ├── search-index.js       # Live index of folders, filed chats, #tags, prompts & actions
    │   │   ├── modal.js              # Material 3 keyboard-driven search palette modal
    │   │   └── controller.js         # Lifecycle & Alt+Shift+K shortcut coordinator
    │   ├── outline/                  # Jump to Turn floating chat outline (Alt+Shift+O)
    │   │   └── controller.js         # Popover builder, smooth scroll & highlight pulse
    │   ├── prompts/                  # Prompt Snippets Library (Alt+Shift+P)
    │   │   ├── store.js              # Starter & custom snippets persistence + Sync hook
    │   │   ├── modal.js              # Filterable Material 3 Prompt Library modal
    │   │   └── controller.js         # Lifecycle, Alt+Shift+P & 1-click prompt insertion
    │   ├── tags/                     # Cross-Folder Chat Tags (Alt+Shift+T)
    │   │   ├── store.js              # Per-chat #tags map persistence + Sync hook
    │   │   ├── modal.js              # Material 3 Chat Tags modal
    │   │   └── controller.js         # Lifecycle & Alt+Shift+T coordinator
    │   ├── token-counter/            # Live Token Counter floating pill
    │   │   └── controller.js         # Debounced draft + active chat token estimator
    │   ├── usage-limits/             # Real-time Usage Limits (5h & weekly) floating pill
    │   │   ├── scraper.js            # /usage DOM/Shadow-DOM text parser & account key helpers
    │   │   ├── silent-refresh.js     # Background /usage tab refresher bridge
    │   │   └── controller.js         # Storage, live watcher & floating pill UI
    │   ├── fork-chat/                # Fork / Continue in a fresh chat (Alt+Shift+F)
    │   │   └── controller.js         # Context brief builder, folder & GitHub link carryover
    │   └── layout-mode/              # Customizable Reading Width (Wide/Full) & Zen Mode (Alt+Shift+Z)
    │       └── controller.js         # Root layout classes, Zen exit pill & keyboard shortcut
    ├── content/
    │   ├── main.js                   # SPA bootstrap, route watcher, sync init & popup bridge
    │   └── styles/                   # Modular Material 3 stylesheets
    │       ├── tokens.css            # Light & dark theme CSS custom properties
    │       ├── components.css        # Icons, pill badges, icon buttons & action buttons
    │       ├── components-forms.css  # Checkboxes, panels, form fields, segmented & progress
    │       ├── overlays.css          # Shared Material 3 modal shell/headers & toast pills
    │       ├── stealth.css           # Stealth deletion overlay suppression rules
    │       ├── bulk-delete.css       # Select trigger, selection toolbar & row states
    │       ├── folders-tree.css      # Folder tree card, header, badges & drag-drop zones
    │       ├── folders-rows.css      # Folder row hover actions, badges & selection states
    │       ├── folders-chats.css     # Recent sync badges, filed chats & pending pill
    │       ├── folders-modals.css    # Folder editor & move modal layouts
    │       ├── folders-studio.css    # Color wheel, icon/emoji studio & style swatches
    │       ├── trash.css             # Hidden trashed rows, Trash trigger & Trash modal
    │       ├── handoff-modal.css     # Antigravity Handoff modal & Rule/Skill .md chips
    │       ├── handoff-triggers.css  # Bottom-right floating dock (Outline + GitHub + Antigravity)
    │       ├── palette.css           # Quick Search & Command Palette styles
    │       ├── outline.css           # Jump to Turn outline popover & turn highlight styles
    │       ├── prompts.css           # Prompt Snippets Library modal styles
    │       ├── tags.css              # Cross-folder Chat Tags modal styles
    │       ├── token-counter.css     # Live Token Counter floating pill styles
    │       ├── usage-limits.css      # Usage Limits (5h & weekly) floating pill styles
    │       └── layout-mode.css       # Wide / Full reading width & Zen mode styles
    ├── options/                      # Dedicated Sync & Backup page (options_ui tab)
    │   ├── options.html
    │   ├── options.css               # Layout, header, cards, banner & buttons
    │   ├── options-panels.css        # Switches, sync status, quota bar, Gist token & stats grid
    │   ├── options-import.css        # Import preview, mode radios & danger zone
    │   ├── sync-card.js              # Firefox Sync card UI & actions
    │   ├── gist-card.js              # GitHub Gist Sync (PC <-> Android) card UI & actions
    │   ├── backup-card.js            # JSON export/import & danger zone actions
    │   └── options.js                # Options page bootstrapper & feedback banner
    └── popup/                        # Toolbar popup (Firefox & Chrome)
        ├── popup.html
        ├── popup.css                 # Popup shell, header, status card & settings layout
        ├── popup-controls.css        # Switches, selects, mini buttons & GitHub inputs
        ├── tab-bridge.js             # Active Gemini tab status & message dispatch
        ├── settings-panel.js         # Popup settings controls, Sync summary & 30d backup nudge
        ├── gist-panel.js             # Popup GitHub Gist Sync (PC <-> Android) controls
        ├── github-panel.js           # Linked repo editor, Auto-Refresh & local PAT UI
        └── popup.js                  # Popup bootstrapper
```

---

## License

Released under the [MIT License](LICENSE).
````

### File: _locales/en/messages.json
```json
{
  "extDescription": {
    "message": "Gemini QoL: folders & subfolders, bulk delete, Trash, prompt library, tags, quick search, token counter, GitHub & Gist sync."
  },
  "popupSectionFolders": { "message": "Folders & Subfolders" },
  "popupSectionTrash": { "message": "Trash & Auto-Purge" },
  "popupSectionSync": { "message": "Sync" },
  "popupSectionBackup": { "message": "Backup & Import" },
  "popupBackupTitle": { "message": "Portable JSON backup" },
  "popupBackupHint": { "message": "Export or restore folders, Trash, prompts, tags & settings" },
  "popupSectionGithub": { "message": "GitHub Auto-Refresh" },
  "popupSectionSelection": { "message": "Selection & Display" },
  "popupEnableFolders": { "message": "Enable folders" },
  "popupEnableFoldersHint": { "message": "Notion-style folders, subfolders, custom icons & local instructions" },
  "popupHideFoldered": { "message": "Hide filed chats from Recent" },
  "popupHideFolderedHint": { "message": "Keep Recent uncluttered once organized" },
  "popupFolderOrder": { "message": "Folder order" },
  "popupFolderOrderHint": { "message": "Manual drag/arrows or alphabetical" },
  "popupOrderManual": { "message": "Manual" },
  "popupSidebarLayout": { "message": "Sidebar layout" },
  "popupSidebarLayoutHint": { "message": "Order of Folders, Trash & Recent" },
  "popupEnableTrash": { "message": "Move deletions to Trash" },
  "popupEnableTrashHint": { "message": "Allow restoring deleted folders & chats before permanent purge" },
  "popupAutoPurge": { "message": "Auto-purge after" },
  "popupAutoPurgeHint": { "message": "Permanent deletion schedule" },
  "popupPurge1h": { "message": "1 hour" },
  "popupPurge1d": { "message": "1 day" },
  "popupPurgeManual": { "message": "Manual only" },
  "popupEnableSync": { "message": "Enable Firefox Sync" },
  "popupSyncNow": { "message": "Sync now" },
  "popupGistSyncTitle": { "message": "GitHub Gist Sync (Cross-Device)" },
  "popupGistSyncNow": { "message": "Gist Sync now" },
  "popupOpenBackup": { "message": "Backup / Import…" },
  "popupLinkedRepo": { "message": "Linked repository (active chat)" },
  "popupAutoRefresh": { "message": "Auto-refresh on push" },
  "popupExcludePinned": { "message": "Exclude pinned conversations" },
  "popupExcludePinnedHint": { "message": "Protects pinned chats from selection" },
  "popupSidebarButton": { "message": "Sidebar button" },
  "popupSidebarButtonHint": { "message": "Show \"Select\" button next to Recent" },
  "popupTokenCounter": { "message": "Live token counter" },
  "popupTokenCounterHint": { "message": "Show estimated tokens for draft & active chat" },
  "popupUsageLimits": { "message": "Usage limits (5h / 7d)" },
  "popupUsageLimitsHint": { "message": "Show live Gemini 5h & weekly gauges in bottom dock" },
  "popupReadingWidth": { "message": "Reading width" },
  "popupReadingWidthHint": { "message": "Expand chat width for code blocks & tables" },
  "popupWidthStandard": { "message": "Standard" },
  "popupWidthWide": { "message": "Wide" },
  "popupWidthFull": { "message": "Full width" },
  "popupZenMode": { "message": "Zen mode" },
  "popupZenModeHint": { "message": "Hide sidebar & distractions (Alt+Shift+Z)" },
  "popupDeletionPace": { "message": "Deletion pace" },
  "popupDeletionPaceHint": { "message": "Delay between permanent deletions" },
  "popupDebugLogs": { "message": "Debug logs" },
  "popupDebugLogsHint": { "message": "Detailed logging in DevTools console (F12)" },
  "popupBtnSave": { "message": "Save" },
  "popupBtnClear": { "message": "Clear" },
  "optionsTitle": { "message": "Groupir — Sync & Backup" },
  "optionsSubtitle": { "message": "Multi-device Firefox Sync & portable JSON backups" },
  "optionsGistTitle": { "message": "GitHub Gist Sync (Cross-Device)" },
  "optionsGistSub": { "message": "Real-time cross-device sync via a private Secret Gist on your own GitHub account (works across Chrome, Firefox & Android, and survives reinstalls)." },
  "optionsExportBackup": { "message": "Export Backup" },
  "optionsExportSub": { "message": "Download a portable JSON snapshot of your folders, instructions, filed chats, prompts, tags, GitHub links, and settings." },
  "optionsExportBtn": { "message": "Download JSON backup" },
  "optionsImportBackup": { "message": "Import Backup" },
  "optionsImportSub": { "message": "Restore from a Groupir JSON backup file (validated locally, max 5 MB)." },
  "optionsImportBtn": { "message": "Import backup" },
  "optionsDataManagement": { "message": "Data Management" },
  "optionsDataManagementSub": { "message": "Reset extension storage independently. Never deletes conversations on Gemini." },
  "optionsClearLocalTitle": { "message": "Clear local extension data" },
  "optionsClearLocalSub": { "message": "Removes all locally saved folders, Trash, prompts, tags, GitHub links, tokens, and usage cache on this device and pauses Sync." },
  "optionsClearLocalBtn": { "message": "Clear local" },
  "optionsClearSyncBtn": { "message": "Clear cloud sync" }
}
```

### File: _locales/fr/messages.json
```json
{
  "extDescription": {
    "message": "Améliorations Gemini : dossiers, suppression en masse, corbeille, prompts, tags, recherche rapide, tokens, GitHub & Gist Sync."
  },
  "popupSectionFolders": { "message": "Dossiers & Sous-dossiers" },
  "popupSectionTrash": { "message": "Corbeille & Auto-purge" },
  "popupSectionSync": { "message": "Synchronisation" },
  "popupSectionBackup": { "message": "Sauvegarde & Import" },
  "popupBackupTitle": { "message": "Sauvegarde JSON portable" },
  "popupBackupHint": { "message": "Exporter ou restaurer dossiers, corbeille, prompts, tags et réglages" },
  "popupSectionGithub": { "message": "GitHub Auto-Refresh" },
  "popupSectionSelection": { "message": "Sélection & Affichage" },
  "popupEnableFolders": { "message": "Activer les dossiers" },
  "popupEnableFoldersHint": { "message": "Dossiers, sous-dossiers, icônes personnalisées et instructions locales" },
  "popupHideFoldered": { "message": "Masquer les chats classés de Récents" },
  "popupHideFolderedHint": { "message": "Garde Récents épuré une fois les chats classés" },
  "popupFolderOrder": { "message": "Ordre des dossiers" },
  "popupFolderOrderHint": { "message": "Manuel (glisser/flèches) ou alphabétique" },
  "popupOrderManual": { "message": "Manuel" },
  "popupSidebarLayout": { "message": "Disposition latérale" },
  "popupSidebarLayoutHint": { "message": "Ordre des sections Dossiers, Corbeille et Récents" },
  "popupEnableTrash": { "message": "Envoyer les suppressions à la corbeille" },
  "popupEnableTrashHint": { "message": "Permet de restaurer dossiers et chats avant la purge définitive" },
  "popupAutoPurge": { "message": "Auto-purge après" },
  "popupAutoPurgeHint": { "message": "Délai avant suppression définitive" },
  "popupPurge1h": { "message": "1 heure" },
  "popupPurge1d": { "message": "1 jour" },
  "popupPurgeManual": { "message": "Manuel uniquement" },
  "popupEnableSync": { "message": "Activer Firefox Sync" },
  "popupSyncNow": { "message": "Synchroniser" },
  "popupGistSyncTitle": { "message": "GitHub Gist Sync (Multi-appareils)" },
  "popupGistSyncNow": { "message": "Synchroniser le Gist" },
  "popupOpenBackup": { "message": "Sauvegarde / Import…" },
  "popupLinkedRepo": { "message": "Dépôt lié (discussion active)" },
  "popupAutoRefresh": { "message": "Rafraîchir auto au push" },
  "popupExcludePinned": { "message": "Protéger les discussions épinglées" },
  "popupExcludePinnedHint": { "message": "Empêche la sélection des discussions épinglées" },
  "popupSidebarButton": { "message": "Bouton dans la barre latérale" },
  "popupSidebarButtonHint": { "message": "Affiche le bouton « Select » près de Récents" },
  "popupTokenCounter": { "message": "Compteur de tokens en direct" },
  "popupTokenCounterHint": { "message": "Affiche l'estimation de tokens du prompt et du chat" },
  "popupUsageLimits": { "message": "Limites d'utilisation (5h / 7j)" },
  "popupUsageLimitsHint": { "message": "Affiche les jauges Gemini 5h et hebdo en bas à droite" },
  "popupReadingWidth": { "message": "Largeur de lecture" },
  "popupReadingWidthHint": { "message": "Élargit le chat pour le code et les tableaux" },
  "popupWidthStandard": { "message": "Standard" },
  "popupWidthWide": { "message": "Large" },
  "popupWidthFull": { "message": "Pleine largeur" },
  "popupZenMode": { "message": "Mode Zen" },
  "popupZenModeHint": { "message": "Masque la barre latérale et les distractions (Alt+Shift+Z)" },
  "popupDeletionPace": { "message": "Cadence de suppression" },
  "popupDeletionPaceHint": { "message": "Délai entre deux suppressions définitives" },
  "popupDebugLogs": { "message": "Journaux de débogage" },
  "popupDebugLogsHint": { "message": "Journaux détaillés dans la console DevTools (F12)" },
  "popupBtnSave": { "message": "Enregistrer" },
  "popupBtnClear": { "message": "Effacer" },
  "optionsTitle": { "message": "Groupir — Synchro & Sauvegarde" },
  "optionsSubtitle": { "message": "Firefox Sync multi-appareils & sauvegardes JSON portables" },
  "optionsGistTitle": { "message": "GitHub Gist Sync (Multi-appareils)" },
  "optionsGistSub": { "message": "Synchronisation temps réel via un Gist secret privé sur votre compte GitHub (fonctionne sur Chrome, Firefox et Android, et survit aux réinstallations)." },
  "optionsExportBackup": { "message": "Exporter une sauvegarde" },
  "optionsExportSub": { "message": "Télécharger un instantané JSON portable de vos dossiers, instructions, chats classés, prompts, tags, liens GitHub et réglages." },
  "optionsExportBtn": { "message": "Télécharger la sauvegarde JSON" },
  "optionsImportBackup": { "message": "Importer une sauvegarde" },
  "optionsImportSub": { "message": "Restaurer depuis un fichier JSON Groupir (validé localement, 5 Mo max)." },
  "optionsImportBtn": { "message": "Importer la sauvegarde" },
  "optionsDataManagement": { "message": "Gestion des données" },
  "optionsDataManagementSub": { "message": "Réinitialise le stockage de l'extension indépendamment. Ne supprime jamais les discussions sur Gemini." },
  "optionsClearLocalTitle": { "message": "Effacer les données locales de l'extension" },
  "optionsClearLocalSub": { "message": "Supprime localement tous les dossiers, la corbeille, les prompts, tags, liens GitHub, jetons et le cache d'usage sur cet appareil, et met Sync en pause." },
  "optionsClearLocalBtn": { "message": "Effacer en local" },
  "optionsClearSyncBtn": { "message": "Effacer le cloud Sync" }
}
```

### File: manifest.json
```json
{
  "manifest_version": 3,
  "default_locale": "en",
  "name": "Groupir - Quality of Life for Gemini",
  "short_name": "Groupir",
  "version": "1.5.0",
  "description": "__MSG_extDescription__",
  "browser_specific_settings": {
    "gecko": {
      "id": "regroupini@blq.dev",
      "strict_min_version": "140.0",
      "data_collection_permissions": {
        "required": [
          "none"
        ]
      }
    },
    "gecko_android": {
      "strict_min_version": "142.0"
    }
  },
  "icons": {
    "16": "icons/icon-16.png",
    "32": "icons/icon-32.png",
    "48": "icons/icon-48.png",
    "96": "icons/icon-96.png",
    "128": "icons/icon-128.png"
  },
  "permissions": [
    "storage",
    "activeTab"
  ],
  "optional_host_permissions": [
    "https://api.github.com/*"
  ],
  "background": {
    "scripts": [
      "src/background/github-poller.js",
      "src/background/gist-sync.js",
      "src/background/usage-refresh.js"
    ]
  },
  "content_security_policy": {
    "extension_pages": "default-src 'self'; connect-src 'self' https://api.github.com; img-src 'self' data:; style-src 'self'; object-src 'none'; base-uri 'none';"
  },
  "action": {
    "default_title": "Groupir - Quality of Life for Gemini",
    "default_popup": "src/popup/popup.html",
    "default_icon": {
      "16": "icons/icon-16.png",
      "32": "icons/icon-32.png",
      "48": "icons/icon-48.png",
      "96": "icons/icon-96.png"
    }
  },
  "options_ui": {
    "page": "src/options/options.html",
    "open_in_tab": true
  },
  "content_scripts": [
    {
      "matches": [
        "https://gemini.google.com/*"
      ],
      "js": [
        "src/shared/settings.js",
        "src/shared/i18n.js",
        "src/shared/icons.js",
        "src/shared/dom.js",
        "src/shared/events.js",
        "src/shared/feedback.js",
        "src/shared/modal.js",
        "src/gemini/routes.js",
        "src/shared/schema.js",
        "src/shared/schema-trash.js",
        "src/sync/compression.js",
        "src/sync/extras.js",
        "src/sync/merge.js",
        "src/sync/pack.js",
        "src/sync/codec.js",
        "src/sync/backup.js",
        "src/sync/storage-io.js",
        "src/sync/backup-ops.js",
        "src/sync/engine.js",
        "src/sync/gist-engine.js",
        "src/gemini/sidebar.js",
        "src/gemini/conversation-extract.js",
        "src/gemini/conversations.js",
        "src/gemini/prompt-editor.js",
        "src/gemini/overlays.js",
        "src/gemini/dom-to-markdown.js",
        "src/gemini/transcript.js",
        "src/gemini/github-selectors.js",
        "src/gemini/github-import.js",
        "src/gemini/file-attach.js",
        "src/gemini/deleter-stealth.js",
        "src/gemini/deleter.js",
        "src/features/trash/store.js",
        "src/features/trash/purge-runner.js",
        "src/features/trash/modal-rows.js",
        "src/features/trash/modal-progress.js",
        "src/features/trash/modal.js",
        "src/features/trash/drag-to-trash.js",
        "src/features/trash/sidebar-entry.js",
        "src/features/trash/actions.js",
        "src/features/trash/controller.js",
        "src/features/folders/store-hierarchy.js",
        "src/features/folders/store-mutations.js",
        "src/features/folders/store.js",
        "src/features/folders/badge.js",
        "src/features/folders/pending-pill.js",
        "src/features/folders/pending-storage.js",
        "src/features/folders/new-chat.js",
        "src/features/folders/drag-drop.js",
        "src/features/folders/recent-sync.js",
        "src/features/folders/sidebar-mount.js",
        "src/features/folders/chat-row.js",
        "src/features/folders/node-renderer.js",
        "src/features/folders/tree-view.js",
        "src/features/folders/studio-controls.js",
        "src/features/folders/editor-location.js",
        "src/features/folders/editor-instructions.js",
        "src/features/folders/editor-modal.js",
        "src/features/folders/move-modal.js",
        "src/features/folders/navigation.js",
        "src/features/folders/selection.js",
        "src/features/folders/actions.js",
        "src/features/folders/controller.js",
        "src/features/bulk-delete/row-selection.js",
        "src/features/bulk-delete/sidebar-trigger.js",
        "src/features/bulk-delete/toolbar-progress.js",
        "src/features/bulk-delete/toolbar-controls.js",
        "src/features/bulk-delete/toolbar.js",
        "src/features/bulk-delete/input-guards.js",
        "src/features/bulk-delete/confirm-modal.js",
        "src/features/bulk-delete/executor.js",
        "src/features/bulk-delete/load-more.js",
        "src/features/bulk-delete/controller.js",
        "src/features/handoff/markdown.js",
        "src/features/handoff/patch-format.js",
        "src/features/handoff/turn-picker.js",
        "src/features/handoff/modal.js",
        "src/features/handoff/quick-triggers.js",
        "src/features/handoff/controller.js",
        "src/features/github-refresh/store.js",
        "src/features/github-refresh/watcher.js",
        "src/features/github-refresh/capture.js",
        "src/features/github-refresh/modal.js",
        "src/features/github-refresh/codebase-import.js",
        "src/features/github-refresh/controller.js",
        "src/features/palette/search-index.js",
        "src/features/palette/modal.js",
        "src/features/palette/controller.js",
        "src/features/outline/controller.js",
        "src/features/prompts/store.js",
        "src/features/prompts/modal.js",
        "src/features/prompts/controller.js",
        "src/features/tags/store.js",
        "src/features/tags/modal.js",
        "src/features/tags/controller.js",
        "src/features/token-counter/controller.js",
        "src/features/usage-limits/scraper.js",
        "src/features/usage-limits/silent-refresh.js",
        "src/features/usage-limits/controller.js",
        "src/features/fork-chat/controller.js",
        "src/features/layout-mode/controller.js",
        "src/content/main.js"
      ],
      "css": [
        "src/content/styles/tokens.css",
        "src/content/styles/components.css",
        "src/content/styles/components-forms.css",
        "src/content/styles/overlays.css",
        "src/content/styles/stealth.css",
        "src/content/styles/bulk-delete.css",
        "src/content/styles/folders-tree.css",
        "src/content/styles/folders-rows.css",
        "src/content/styles/folders-chats.css",
        "src/content/styles/folders-modals.css",
        "src/content/styles/folders-studio.css",
        "src/content/styles/trash.css",
        "src/content/styles/handoff-modal.css",
        "src/content/styles/handoff-triggers.css",
        "src/content/styles/palette.css",
        "src/content/styles/outline.css",
        "src/content/styles/prompts.css",
        "src/content/styles/tags.css",
        "src/content/styles/token-counter.css",
        "src/content/styles/usage-limits.css",
        "src/content/styles/layout-mode.css"
      ],
      "run_at": "document_idle"
    }
  ]
}
```

### File: src/background/gist-sync.js
```js
(() => {
  'use strict';

  const api = typeof browser !== 'undefined' ? browser : chrome;
  const GITHUB_ORIGIN = 'https://api.github.com/*';
  const GIST_TOKEN_KEY = 'regroupini_gist_token_v1';
  const GIST_META_KEY = 'regroupini_gist_meta_v1';
  const GIST_FILENAME = 'groupir-sync.json';
  const GIST_DESCRIPTION = 'Groupir Sync Snapshot (private)';
  const GIST_ID_RE = /^[a-fA-F0-9]{8,64}$/;
  const MAX_GIST_BYTES = 1024 * 1024; // 1 MiB safety cap
  const MAX_DISCOVERY_PAGES = 5;

  let opQueue = Promise.resolve();

  function enqueue(fn) {
    const next = opQueue.then(fn, fn);
    opQueue = next.catch(() => {});
    return next;
  }

  function isAllowedSender(sender) {
    if (!sender || !api?.runtime?.id || sender.id !== api.runtime.id) return false;
    const url = sender.url || sender.tab?.url || '';
    if (!url) return !sender.tab;
    const extOrigin = api.runtime.getURL?.('') || '';
    return (extOrigin && url.startsWith(extOrigin)) || url.startsWith('https://gemini.google.com/');
  }

  async function hasGithubPermission() {
    if (!api?.permissions?.contains) return false;
    try {
      return await api.permissions.contains({ origins: [GITHUB_ORIGIN] });
    } catch {
      return false;
    }
  }

  async function readLocalToken() {
    if (!api?.storage?.local) return '';
    try {
      const res = await api.storage.local.get(GIST_TOKEN_KEY);
      const raw = res?.[GIST_TOKEN_KEY];
      return typeof raw === 'string' ? raw.trim() : '';
    } catch {
      return '';
    }
  }

  async function readGistMeta() {
    if (!api?.storage?.local) return {};
    try {
      const res = await api.storage.local.get(GIST_META_KEY);
      return res?.[GIST_META_KEY] && typeof res[GIST_META_KEY] === 'object' ? res[GIST_META_KEY] : {};
    } catch {
      return {};
    }
  }

  async function writeGistMeta(partial) {
    if (!api?.storage?.local) return;
    try {
      const prev = await readGistMeta();
      await api.storage.local.set({ [GIST_META_KEY]: { ...prev, ...partial } });
    } catch {
      // Ignore meta write errors
    }
  }

  function authHeaders(token) {
    return {
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    };
  }

  function extractNextLink(headerVal) {
    const m = String(headerVal || '').match(/<([^>]+)>;\s*rel="next"/i);
    if (!m) return '';
    try {
      const parsed = new URL(m[1]);
      return parsed.origin === 'https://api.github.com' ? parsed.href : '';
    } catch {
      return '';
    }
  }

  async function discoverExistingGistId(token) {
    let url = 'https://api.github.com/gists?per_page=100';
    for (let page = 0; page < MAX_DISCOVERY_PAGES && url; page += 1) {
      const resp = await fetch(url, {
        method: 'GET',
        headers: authHeaders(token),
        cache: 'no-store',
        credentials: 'omit',
      });
      if (resp.status === 401) return { ok: false, reason: 'invalid_token' };
      if (resp.status === 403 || resp.status === 429) return { ok: false, reason: 'forbidden_or_rate_limited' };
      if (!resp.ok) return { ok: false, reason: `http_${resp.status}` };

      const list = await resp.json();
      if (!Array.isArray(list) || list.length === 0) break;
      const found = list.find(
        (g) => g && typeof g === 'object' && g.files && Object.prototype.hasOwnProperty.call(g.files, GIST_FILENAME)
      );
      if (found?.id && GIST_ID_RE.test(found.id)) {
        return { ok: true, gistId: found.id };
      }
      url = extractNextLink(resp.headers.get('link'));
    }
    return { ok: true, gistId: '' };
  }

  async function pullGist(attempt = 0) {
    if (!(await hasGithubPermission())) return { ok: false, reason: 'permission_missing' };
    const token = await readLocalToken();
    if (!token) return { ok: false, reason: 'token_missing' };

    const meta = await readGistMeta();
    let gistId = typeof meta.gistId === 'string' && GIST_ID_RE.test(meta.gistId) ? meta.gistId : '';

    try {
      if (!gistId) {
        const disc = await discoverExistingGistId(token);
        if (!disc.ok) return disc;
        gistId = disc.gistId;
        if (!gistId) return { ok: true, found: false };
        await writeGistMeta({ gistId });
      }

      const resp = await fetch(`https://api.github.com/gists/${encodeURIComponent(gistId)}`, {
        method: 'GET',
        headers: authHeaders(token),
        cache: 'no-store',
        credentials: 'omit',
      });

      if (resp.status === 404) {
        await writeGistMeta({ gistId: '' });
        if (attempt >= 1) return { ok: true, found: false };
        const disc = await discoverExistingGistId(token);
        if (!disc.ok) return disc;
        if (!disc.gistId || disc.gistId === gistId) return { ok: true, found: false };
        await writeGistMeta({ gistId: disc.gistId });
        return pullGist(attempt + 1);
      }
      if (resp.status === 401) return { ok: false, reason: 'invalid_token' };
      if (resp.status === 403 || resp.status === 429) return { ok: false, reason: 'forbidden_or_rate_limited' };
      if (!resp.ok) return { ok: false, reason: `http_${resp.status}` };

      const data = await resp.json();
      const file = data?.files?.[GIST_FILENAME];
      if (!file || typeof file.content !== 'string') {
        return { ok: true, found: false, gistId };
      }
      if (file.truncated) {
        return { ok: false, reason: 'truncated' };
      }
      if (new TextEncoder().encode(file.content).length > MAX_GIST_BYTES) {
        return { ok: false, reason: 'too_large' };
      }
      return {
        ok: true,
        found: true,
        gistId,
        content: file.content,
        updatedAt: data.updated_at || '',
      };
    } catch (err) {
      return { ok: false, reason: 'network_error', error: String(err?.message || err || '') };
    }
  }

  async function pushGist({ content }, attempt = 0) {
    if (typeof content !== 'string' || !content) return { ok: false, reason: 'empty_payload' };
    if (new TextEncoder().encode(content).length > MAX_GIST_BYTES) {
      return { ok: false, reason: 'too_large' };
    }
    if (!(await hasGithubPermission())) return { ok: false, reason: 'permission_missing' };
    const token = await readLocalToken();
    if (!token) return { ok: false, reason: 'token_missing' };

    const meta = await readGistMeta();
    const gistId = typeof meta.gistId === 'string' && GIST_ID_RE.test(meta.gistId) ? meta.gistId : '';

    const url = gistId
      ? `https://api.github.com/gists/${encodeURIComponent(gistId)}`
      : 'https://api.github.com/gists';
    const method = gistId ? 'PATCH' : 'POST';
    const body = JSON.stringify({
      description: GIST_DESCRIPTION,
      ...(gistId ? {} : { public: false }),
      files: { [GIST_FILENAME]: { content } },
    });

    try {
      const resp = await fetch(url, {
        method,
        headers: authHeaders(token),
        body,
        cache: 'no-store',
        credentials: 'omit',
      });
      if (resp.status === 404 && gistId && attempt < 1) {
        await writeGistMeta({ gistId: '' });
        return pushGist({ content }, attempt + 1);
      }
      if (resp.status === 401) return { ok: false, reason: 'invalid_token' };
      if (resp.status === 403 || resp.status === 429) return { ok: false, reason: 'forbidden_or_rate_limited' };
      if (!resp.ok) return { ok: false, reason: `http_${resp.status}` };

      const data = await resp.json();
      const savedId = data?.id && GIST_ID_RE.test(data.id) ? data.id : gistId;
      if (savedId) await writeGistMeta({ gistId: savedId });
      return { ok: true, gistId: savedId, updatedAt: data?.updated_at || '' };
    } catch (err) {
      return { ok: false, reason: 'network_error', error: String(err?.message || err || '') };
    }
  }

  async function getTokenStatus() {
    const token = await readLocalToken();
    return { ok: true, hasToken: Boolean(token) };
  }

  if (api?.runtime?.onMessage) {
    api.runtime.onMessage.addListener((message, sender, sendResponse) => {
      if (!isAllowedSender(sender)) return undefined;
      if (!message || typeof message !== 'object') return undefined;

      let task = null;
      if (message.type === 'RGI_GIST_PULL') task = enqueue(() => pullGist());
      else if (message.type === 'RGI_GIST_PUSH') task = enqueue(() => pushGist(message));
      else if (message.type === 'RGI_GIST_STATUS') task = getTokenStatus();
      if (!task) return undefined;

      task.then(sendResponse, () => sendResponse({ ok: false, reason: 'internal_error' }));
      return true;
    });
  }
})();
```

### File: src/background/github-poller.js
```js
(() => {
  'use strict';

  const api = typeof browser !== 'undefined' ? browser : chrome;
  const GITHUB_ORIGIN = 'https://api.github.com/*';
  const TOKEN_STORAGE_KEY = 'regroupini_github_token_v1';
  const SETTINGS_STORAGE_KEY = 'regroupini_settings_v1';
  const PENDING_PERM_KEY = 'rgi_pending_gh_perm';
  const PENDING_PERM_TTL_MS = 2 * 60 * 1000;

  const OWNER_REPO_RE = /^[a-zA-Z0-9_.-]{1,100}$/;
  const BRANCH_RE = /^[a-zA-Z0-9_./-]{0,128}$/;

  function isSafeRepoSegment(val) {
    return OWNER_REPO_RE.test(val) && val !== '.' && val !== '..';
  }

  function isSafeBranch(val) {
    if (!BRANCH_RE.test(val)) return false;
    return !val.split('/').some((seg) => seg === '.' || seg === '..');
  }

  function isAllowedSender(sender) {
    if (!sender || !api?.runtime?.id || sender.id !== api.runtime.id) return false;
    const url = sender.url || sender.tab?.url || '';
    if (!url) return !sender.tab;
    const extOrigin = api.runtime.getURL?.('') || '';
    return (extOrigin && url.startsWith(extOrigin)) || url.startsWith('https://gemini.google.com/');
  }

  async function hasGithubPermission() {
    if (!api?.permissions?.contains) return false;
    try {
      return await api.permissions.contains({ origins: [GITHUB_ORIGIN] });
    } catch {
      return false;
    }
  }

  async function readLocalToken() {
    if (!api?.storage?.local) return '';
    try {
      const res = await api.storage.local.get(TOKEN_STORAGE_KEY);
      const raw = res?.[TOKEN_STORAGE_KEY];
      return typeof raw === 'string' ? raw.trim() : '';
    } catch {
      return '';
    }
  }

  async function checkLatestCommit({ owner, repo, branch = '', etag = '' }) {
    const cleanOwner = String(owner || '').trim();
    const cleanRepo = String(repo || '').trim().replace(/\.git$/i, '');
    const cleanBranch = String(branch || '').trim();

    if (!isSafeRepoSegment(cleanOwner) || !isSafeRepoSegment(cleanRepo) || !isSafeBranch(cleanBranch)) {
      return { ok: false, reason: 'invalid_repo' };
    }

    const permitted = await hasGithubPermission();
    if (!permitted) {
      return { ok: false, reason: 'permission_missing' };
    }

    const token = await readLocalToken();
    const encodedOwner = encodeURIComponent(cleanOwner);
    const encodedRepo = encodeURIComponent(cleanRepo);
    const url = cleanBranch
      ? `https://api.github.com/repos/${encodedOwner}/${encodedRepo}/commits/${encodeURIComponent(cleanBranch)}`
      : `https://api.github.com/repos/${encodedOwner}/${encodedRepo}/commits?per_page=1`;

    const headers = {
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
    };
    if (etag && typeof etag === 'string' && etag.length <= 128) {
      headers['If-None-Match'] = etag;
    }
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    try {
      const resp = await fetch(url, {
        method: 'GET',
        headers,
        cache: 'no-store',
        credentials: 'omit',
      });

      const nextEtag = resp.headers.get('etag') || etag || '';

      if (resp.status === 304) {
        return { ok: true, unchanged: true, etag: nextEtag };
      }

      if (resp.status === 401) {
        return { ok: false, status: 401, reason: 'invalid_token' };
      }
      if (resp.status === 403) {
        return { ok: false, status: 403, reason: 'rate_limited_or_forbidden' };
      }
      if (resp.status === 404) {
        return { ok: false, status: 404, reason: 'not_found_or_private' };
      }
      if (!resp.ok) {
        return { ok: false, status: resp.status, reason: `http_${resp.status}` };
      }

      const data = await resp.json();
      const entry = Array.isArray(data) ? data[0] : data;
      const sha = typeof entry?.sha === 'string' ? entry.sha.trim() : '';
      if (!sha) {
        return { ok: false, reason: 'empty_response' };
      }

      return {
        ok: true,
        unchanged: false,
        sha,
        etag: nextEtag,
      };
    } catch {
      return { ok: false, reason: 'network_error' };
    }
  }

  const MAX_CODEBASE_BYTES = 2 * 1024 * 1024; // 2 MiB safety cap
  const ALLOWED_CODEBASE_FILES = new Set(['CODEBASE.md', 'DIFF.md']);

  async function fetchCodebaseMarkdown({ owner, repo, branch = 'gemini', targetFile = 'CODEBASE.md' }) {
    const cleanOwner = String(owner || '').trim();
    const cleanRepo = String(repo || '').trim().replace(/\.git$/i, '');
    const cleanBranch = String(branch || 'gemini').trim() || 'gemini';
    const fileName = ALLOWED_CODEBASE_FILES.has(targetFile) ? targetFile : 'CODEBASE.md';

    if (!isSafeRepoSegment(cleanOwner) || !isSafeRepoSegment(cleanRepo) || !isSafeBranch(cleanBranch)) {
      return { ok: false, reason: 'invalid_repo' };
    }
    if (!(await hasGithubPermission())) {
      return { ok: false, reason: 'permission_missing' };
    }

    const token = await readLocalToken();
    const headers = {
      Accept: 'application/vnd.github.raw+json',
      'X-GitHub-Api-Version': '2022-11-28',
    };
    if (token) headers.Authorization = `Bearer ${token}`;

    const branchesToTry = cleanBranch === 'gemini' ? ['gemini'] : [cleanBranch, 'gemini'];
    let lastStatus = 0;

    for (const ref of branchesToTry) {
      const url =
        `https://api.github.com/repos/${encodeURIComponent(cleanOwner)}/${encodeURIComponent(cleanRepo)}` +
        `/contents/${encodeURIComponent(fileName)}?ref=${encodeURIComponent(ref)}`;

      try {
        const resp = await fetch(url, {
          method: 'GET',
          headers,
          cache: 'no-store',
          credentials: 'omit',
        });
        lastStatus = resp.status;
        if (resp.status === 404) continue;
        if (resp.status === 401) return { ok: false, status: 401, reason: 'invalid_token' };
        if (resp.status === 403) return { ok: false, status: 403, reason: 'rate_limited_or_forbidden' };
        if (!resp.ok) return { ok: false, status: resp.status, reason: `http_${resp.status}` };

        const text = await resp.text();
        const byteLength = new TextEncoder().encode(text).length;
        if (!byteLength) return { ok: false, reason: 'empty_file' };
        if (byteLength > MAX_CODEBASE_BYTES) return { ok: false, reason: 'too_large' };

        return { ok: true, filename: fileName, markdown: text, byteLength, branch: ref };
      } catch (err) {
        return { ok: false, reason: 'network_error', error: String(err?.message || err || '') };
      }
    }

    return { ok: false, status: lastStatus || 404, reason: 'not_found' };
  }

  async function consumePendingPermIntent() {
    const stores = [api?.storage?.session, api?.storage?.local].filter(Boolean);
    for (const store of stores) {
      try {
        const res = await store.get(PENDING_PERM_KEY);
        const intent = res?.[PENDING_PERM_KEY];
        if (intent && typeof intent === 'object') {
          await store.remove(PENDING_PERM_KEY).catch(() => {});
          if (Date.now() - (Number(intent.at) || 0) <= PENDING_PERM_TTL_MS) return intent.target;
        }
      } catch {
        // Ignore unavailable storage area
      }
    }
    return '';
  }

  if (api?.permissions?.onAdded) {
    api.permissions.onAdded.addListener(async (perms) => {
      const origins = Array.isArray(perms?.origins) ? perms.origins : [];
      if (!origins.some((o) => o === GITHUB_ORIGIN || o.startsWith('https://api.github.com/'))) return;
      if (!api?.storage?.local) return;
      try {
        const target = await consumePendingPermIntent();
        if (target !== 'gist' && target !== 'auto_refresh') return;
        const key = target === 'gist' ? 'enableGistSync' : 'enableGithubAutoRefresh';
        const res = await api.storage.local.get(SETTINGS_STORAGE_KEY);
        const cur = res?.[SETTINGS_STORAGE_KEY] && typeof res[SETTINGS_STORAGE_KEY] === 'object' ? res[SETTINGS_STORAGE_KEY] : {};
        if (!cur[key]) await api.storage.local.set({ [SETTINGS_STORAGE_KEY]: { ...cur, [key]: true } });
      } catch {
        // Ignore storage write failure
      }
    });
  }

  if (api?.runtime?.onMessage) {
    api.runtime.onMessage.addListener((message, sender, sendResponse) => {
      if (!isAllowedSender(sender)) return undefined;
      if (!message || typeof message !== 'object') return undefined;

      let task = null;
      if (message.type === 'RGI_GITHUB_CHECK_COMMIT') {
        task = checkLatestCommit(message);
      } else if (message.type === 'RGI_GITHUB_FETCH_CODEBASE') {
        task = fetchCodebaseMarkdown(message);
      }
      if (!task) return undefined;

      task.then(sendResponse, () => sendResponse({ ok: false, reason: 'internal_error' }));
      return true;
    });
  }
})();
```

### File: src/background/service-worker.js
```js
'use strict';

// Chrome Manifest V3 service worker entrypoint (loads shared background modules)
importScripts('github-poller.js', 'gist-sync.js', 'usage-refresh.js');
```

### File: src/background/usage-refresh.js
```js
(() => {
  'use strict';

  const api = typeof browser !== 'undefined' ? browser : chrome;
  const SAFE_PREFIX_RE = /^(?:\/u\/\d+)?$/;
  const BG_USAGE_HASH = '#rgi-bg-usage';
  const BG_TAB_TIMEOUT_MS = 12000;
  const SESSION_KEY = 'rgi_bg_usage_tabs';

  const tabTimers = new Map();

  function isAllowedSender(sender) {
    if (!sender || !api?.runtime?.id || sender.id !== api.runtime.id) return false;
    const url = sender.url || sender.tab?.url || '';
    if (!url) return !sender.tab;
    const extOrigin = api.runtime.getURL?.('') || '';
    return (extOrigin && url.startsWith(extOrigin)) || url.startsWith('https://gemini.google.com/');
  }

  function isBgUsageUrl(rawUrl) {
    if (typeof rawUrl !== 'string' || !rawUrl) return false;
    try {
      const parsed = new URL(rawUrl);
      return parsed.protocol === 'https:' && parsed.hostname === 'gemini.google.com' && parsed.hash === BG_USAGE_HASH;
    } catch {
      return false;
    }
  }

  async function readTrackedMap() {
    try {
      const res = await api?.storage?.session?.get?.(SESSION_KEY);
      const val = res?.[SESSION_KEY];
      if (val && typeof val === 'object' && !Array.isArray(val)) return { ...val };
    } catch {
      // storage.session unavailable
    }
    return {};
  }

  async function writeTrackedMap(map) {
    try {
      await api?.storage?.session?.set?.({ [SESSION_KEY]: map });
    } catch {
      // storage.session unavailable
    }
  }

  async function sweepExpiredTabs() {
    const map = await readTrackedMap();
    const now = Date.now();
    let changed = false;
    for (const [idStr, expiresAt] of Object.entries(map)) {
      if (now >= Number(expiresAt || 0)) {
        const tabId = Number(idStr);
        delete map[idStr];
        changed = true;
        clearTimer(tabId);
        try {
          api.tabs?.remove?.(tabId)?.catch?.(() => {});
        } catch {
          // Tab already closed
        }
      }
    }
    if (changed) await writeTrackedMap(map);
    return map;
  }

  function clearTimer(tabId) {
    const timer = tabTimers.get(tabId);
    if (timer) clearTimeout(timer);
    tabTimers.delete(tabId);
  }

  async function isTrackedBgTab(tabId, tabUrl = '') {
    if (tabTimers.has(tabId) || isBgUsageUrl(tabUrl)) return true;
    const map = await readTrackedMap();
    return Object.prototype.hasOwnProperty.call(map, String(tabId));
  }

  async function closeTrackedTab(tabId) {
    clearTimer(tabId);
    const map = await readTrackedMap();
    if (Object.prototype.hasOwnProperty.call(map, String(tabId))) {
      delete map[String(tabId)];
      await writeTrackedMap(map);
    }
    try {
      api.tabs?.remove?.(tabId)?.catch?.(() => {});
    } catch {
      // Tab may already be closed
    }
  }

  async function startBackgroundUsageRefresh(prefix = '') {
    if (!api?.tabs?.create) return { ok: false, reason: 'unavailable' };
    const activeMap = await sweepExpiredTabs();
    if (Object.keys(activeMap).length > 0 || tabTimers.size > 0) {
      return { ok: false, reason: 'busy' };
    }
    const cleanPrefix = SAFE_PREFIX_RE.test(String(prefix || '')) ? String(prefix || '') : '';
    const url = `https://gemini.google.com${cleanPrefix}/usage${BG_USAGE_HASH}`;
    try {
      const tab = await api.tabs.create({ url, active: false });
      if (!tab || typeof tab.id !== 'number') {
        return { ok: false, reason: 'create_failed' };
      }
      activeMap[String(tab.id)] = Date.now() + BG_TAB_TIMEOUT_MS;
      await writeTrackedMap(activeMap);
      const timer = setTimeout(() => {
        closeTrackedTab(tab.id);
      }, BG_TAB_TIMEOUT_MS);
      tabTimers.set(tab.id, timer);
      return { ok: true, tabId: tab.id };
    } catch {
      return { ok: false, reason: 'create_error' };
    }
  }

  if (api?.tabs?.onRemoved) {
    api.tabs.onRemoved.addListener((tabId) => {
      clearTimer(tabId);
      readTrackedMap().then((map) => {
        if (!Object.prototype.hasOwnProperty.call(map, String(tabId))) return;
        delete map[String(tabId)];
        writeTrackedMap(map);
      });
    });
  }

  sweepExpiredTabs();

  if (api?.runtime?.onMessage) {
    api.runtime.onMessage.addListener((message, sender, sendResponse) => {
      if (!isAllowedSender(sender)) return undefined;
      if (!message || typeof message !== 'object') return undefined;

      if (message.type === 'RGI_USAGE_BG_REFRESH') {
        startBackgroundUsageRefresh(message.prefix).then(sendResponse, () =>
          sendResponse({ ok: false, reason: 'internal_error' })
        );
        return true;
      }
      if (message.type === 'RGI_USAGE_BG_DONE') {
        const tabId = sender?.tab?.id;
        const senderUrl = sender?.url || sender?.tab?.url || '';
        if (typeof tabId === 'number') {
          isTrackedBgTab(tabId, senderUrl)
            .then((allowed) => (allowed ? closeTrackedTab(tabId) : undefined))
            .then(() => sendResponse({ ok: true }), () => sendResponse({ ok: true }));
          return true;
        }
        sendResponse({ ok: true });
        return false;
      }
      return undefined;
    });
  }
})();
```

### File: src/content/main.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});

  if (root._bootstrapped) return;
  root._bootstrapped = true;

  const { log, setDebug } = root.dom;
  const sel = root.selectors;
  const syncEngine = root.syncEngine;
  const gistSyncEngine = root.gistSyncEngine;
  const bulkDelete = root.features.bulkDelete;
  const folders = root.features.folders;
  const trash = root.features.trash;
  const handoff = root.features.handoff;
  const githubRefresh = root.features.githubRefresh;
  const palette = root.features.palette;
  const outline = root.features.outline;
  const prompts = root.features.prompts;
  const tags = root.features.tags;
  const tokenCounter = root.features.tokenCounter;
  const usageLimits = root.features.usageLimits;
  const forkChat = root.features.forkChat;
  const layoutMode = root.features.layoutMode;

  let currentSettings = { ...root.settings.DEFAULTS };
  let lastUrl = window.location.href;

  function buildStatusPayload() {
    return {
      ok: true,
      settings: currentSettings,
      ...bulkDelete.getStateSnapshot(),
      ...(folders ? folders.getStateSnapshot() : {}),
      ...(trash ? trash.getStateSnapshot() : {}),
      githubLink: githubRefresh ? githubRefresh.getLinkForCurrentChat() : null,
      hasActiveChat: Boolean(sel.getCurrentConversationInfo()),
    };
  }

  function applySettings(next) {
    const wasSyncEnabled = Boolean(currentSettings.enableSync);
    const wasGistEnabled = Boolean(currentSettings.enableGistSync);
    currentSettings = root.settings.sanitize(next);
    setDebug(currentSettings.debugLogs);
    trash?.updateSettings(currentSettings);
    folders?.updateSettings(currentSettings);
    bulkDelete.updateSettings(currentSettings);
    handoff?.scheduleSync();
    githubRefresh?.updateSettings(currentSettings);
    tokenCounter?.updateSettings(currentSettings);
    usageLimits?.updateSettings(currentSettings);
    layoutMode?.applySettings(currentSettings);
    if (!wasSyncEnabled && currentSettings.enableSync) syncEngine?.syncNow();
    if (!wasGistEnabled && currentSettings.enableGistSync) gistSyncEngine?.syncNow();
  }

  function handleRouteChange() {
    const nowUrl = window.location.href;
    if (nowUrl === lastUrl) return;
    lastUrl = nowUrl;
    log('debug', 'SPA route changed:', nowUrl);
    if (sel.isGeminiAppPage(nowUrl)) {
      if (trash) trash.scheduleSync();
      if (folders) folders.onRouteChange();
      bulkDelete.scheduleSync();
      if (handoff) handoff.onRouteChange();
      if (githubRefresh) githubRefresh.onRouteChange();
      if (outline) outline.onRouteChange();
      if (tokenCounter) tokenCounter.onRouteChange();
      if (usageLimits) usageLimits.onRouteChange();
      if (forkChat) forkChat.onRouteChange();
      if (layoutMode) layoutMode.onRouteChange();
    }
  }

  function setupMessageBridge() {
    const api = root.extApi;
    if (!api || !api.runtime || !api.runtime.onMessage) return;

    api.runtime.onMessage.addListener((message, sender, sendResponse) => {
      if (!sender || !api.runtime.id || sender.id !== api.runtime.id) {
        return undefined;
      }
      if (!message || typeof message !== 'object') return undefined;

      const replyAsync = (promise) => {
        Promise.resolve(promise).then(sendResponse, () => sendResponse({ ok: false, error: 'Internal error' }));
        return true;
      };

      switch (message.type) {
        case 'RGI_GET_STATUS':
          sendResponse(buildStatusPayload());
          return false;

        case 'RGI_TOGGLE_SELECTION': {
          const desired =
            typeof message.enabled === 'boolean' ? message.enabled : undefined;
          bulkDelete.toggleSelectionMode(desired);
          sendResponse(buildStatusPayload());
          return false;
        }

        case 'RGI_LOAD_MORE':
          return replyAsync(bulkDelete.loadMoreRecent().then(() => buildStatusPayload()));

        case 'RGI_NEW_FOLDER':
          if (folders && folders.isEnabled()) {
            folders.openFolderEditorModal(null);
          }
          sendResponse(buildStatusPayload());
          return false;

        case 'RGI_OPEN_TRASH':
          if (trash && trash.isEnabled()) {
            trash.openModal();
          }
          sendResponse(buildStatusPayload());
          return false;

        case 'RGI_OPEN_HANDOFF':
          if (handoff) {
            handoff.openModal();
          }
          sendResponse(buildStatusPayload());
          return false;

        case 'RGI_OPEN_PALETTE':
          if (palette) {
            palette.open();
          }
          sendResponse(buildStatusPayload());
          return false;

        case 'RGI_SET_GITHUB_LINK':
          if (!githubRefresh) {
            sendResponse({ ok: false, error: 'Unavailable' });
            return false;
          }
          return replyAsync(
            githubRefresh
              .setLinkForCurrentChat({
                repoUrl: message.repoUrl || '',
                branch: message.branch || '',
              })
              .then((res) => ({ ...buildStatusPayload(), ...res }))
          );

        case 'RGI_CLEAR_GITHUB_LINK':
          if (!githubRefresh) {
            sendResponse({ ok: false, error: 'Unavailable' });
            return false;
          }
          return replyAsync(githubRefresh.clearLinkForCurrentChat().then(() => buildStatusPayload()));

        case 'RGI_UPDATE_SETTINGS':
          applySettings(message.settings || {});
          sendResponse(buildStatusPayload());
          return false;

        default:
          return undefined;
      }
    });
  }

  async function safeInit(label, fn) {
    try {
      await fn();
    } catch (err) {
      log('warn', `Init failed (${label}):`, err);
    }
  }

  async function bootstrap() {
    if (!sel.isGeminiAppPage()) return;

    const loaded = await root.settings.load();
    currentSettings = loaded;
    setDebug(currentSettings.debugLogs);

    // Short-circuit ephemeral /usage background tabs: only run usageLimits scraper
    if (root.usageLimits?.isUsagePage?.()) {
      if (usageLimits) await safeInit('usageLimits', () => usageLimits.init(currentSettings));
      if (!root.usageLimits?.isBgUsageTab?.()) {
        window.addEventListener('popstate', () => {
          if (!root.usageLimits?.isUsagePage?.()) window.location.reload();
        });
      }
      return;
    }

    if (githubRefresh) await safeInit('githubRefresh', () => githubRefresh.init(currentSettings));
    if (trash) await safeInit('trash', () => trash.init(currentSettings));
    if (folders) await safeInit('folders', () => folders.init(currentSettings));
    await safeInit('bulkDelete', () => bulkDelete.init(currentSettings));
    if (handoff) await safeInit('handoff', () => handoff.init());
    if (palette) await safeInit('palette', () => palette.init());
    if (outline) await safeInit('outline', () => outline.init());
    if (prompts) await safeInit('prompts', () => prompts.init());
    if (tags) await safeInit('tags', () => tags.init());
    if (tokenCounter) await safeInit('tokenCounter', () => tokenCounter.init(currentSettings));
    if (usageLimits) await safeInit('usageLimits', () => usageLimits.init(currentSettings));
    if (forkChat) await safeInit('forkChat', () => forkChat.init());
    if (layoutMode) await safeInit('layoutMode', () => layoutMode.init(currentSettings));

    root.settings.onChange((next) => {
      applySettings(next);
    });
    if (syncEngine) await safeInit('syncEngine', () => syncEngine.init());
    if (gistSyncEngine) await safeInit('gistSyncEngine', () => gistSyncEngine.init());

    setupMessageBridge();

    window.addEventListener('popstate', handleRouteChange);
    window.addEventListener('hashchange', handleRouteChange);
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) handleRouteChange();
    });
    setInterval(() => {
      if (!document.hidden) handleRouteChange();
    }, 1500);

    setTimeout(() => {
      if (trash) trash.scheduleSync();
      if (folders) folders.scheduleSync();
      bulkDelete.scheduleSync();
    }, 600);

    log('debug', 'Groupir ready on', window.location.href);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap, { once: true });
  } else {
    bootstrap();
  }
})();
```

### File: src/content/styles/bulk-delete.css
```css
/* Bulk Delete module: sidebar Select trigger, sticky toolbar, row checkboxes & confirm list */

/* Header row alignment next to "Recent" */
.rgi-recent-header-row {
  display: flex !important;
  align-items: center !important;
  justify-content: space-between !important;
  gap: 8px !important;
  padding-right: 8px !important;
}

.rgi-recent-header-row > :not([data-rgi-owned="true"]) {
  flex: 1 1 auto;
  min-width: 0;
}

.rgi-trigger-bar {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding: 2px 10px 6px;
  overflow-anchor: none;
}

.rgi-trigger-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px solid var(--rgi-border);
  background: transparent;
  color: var(--rgi-text-muted);
  font-family: "Google Sans", Roboto, Arial, sans-serif;
  font-size: 12px;
  font-weight: 500;
  line-height: 1.2;
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
  transition: background-color 140ms ease, color 140ms ease, border-color 140ms ease;
}

.rgi-trigger-btn:hover {
  background: var(--rgi-surface-hover);
  color: var(--rgi-text);
}

.rgi-trigger-btn.rgi-active {
  background: var(--rgi-accent-soft);
  border-color: var(--rgi-accent);
  color: var(--rgi-accent);
}

/* Sticky compact action bar inside sidebar */
.rgi-toolbar {
  position: sticky;
  top: 0;
  z-index: 20;
  overflow-anchor: none;
  margin: 4px 8px 8px;
  padding: 10px;
  border-radius: 14px;
  background: var(--rgi-surface);
  border: 1px solid var(--rgi-border);
  color: var(--rgi-text);
  font-family: "Google Sans", Roboto, Arial, sans-serif;
  display: flex;
  flex-direction: column;
  gap: 8px;
  box-sizing: border-box;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.14);
}

.rgi-tb-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

.rgi-tb-top-right {
  display: flex;
  align-items: center;
  gap: 4px;
}

.rgi-master-toggle {
  display: inline-flex !important;
  align-items: center !important;
  gap: 6px !important;
  padding: 2px 6px 2px 2px !important;
  margin: 0 !important;
  border: none !important;
  border-radius: 8px !important;
  background: transparent !important;
  box-shadow: none !important;
  font-family: inherit !important;
  font-size: 12.5px !important;
  font-weight: 500 !important;
  color: var(--rgi-text) !important;
  cursor: pointer !important;
  user-select: none !important;
  -moz-user-select: none !important;
}

.rgi-master-toggle:hover:not(:disabled) {
  background: var(--rgi-surface-hover) !important;
}

.rgi-master-toggle:disabled {
  opacity: 0.45 !important;
  cursor: default !important;
}

.rgi-tb-actions-row {
  display: flex;
  align-items: center;
  gap: 6px;
}

.rgi-tb-progress-wrap {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.rgi-tb-actions-row .rgi-btn-move {
  flex: 0 0 auto;
  width: auto;
  padding: 7px 11px;
}

.rgi-tb-actions-row .rgi-btn-danger {
  flex: 1 1 auto;
}

.rgi-tb-meta {
  font-size: 11px;
  color: var(--rgi-text-muted);
  text-align: center;
  line-height: 1.3;
}

/* Conversation row checkboxes & selection states */
.rgi-row-selectable {
  position: relative !important;
  display: flex !important;
  align-items: center !important;
  cursor: pointer !important;
  border-radius: 999px;
  user-select: none !important;
  -moz-user-select: none !important;
  transition: background-color 120ms ease;
}

.rgi-row-selectable.rgi-row-selected {
  background-color: var(--rgi-accent-soft) !important;
}

.rgi-row-selectable > [data-test-id="conversation"],
.rgi-row-selectable > a {
  flex: 1 1 auto !important;
  min-width: 0 !important;
}

.rgi-row-pinned-excluded {
  opacity: 0.58;
}

.rgi-row-check-wrap {
  position: relative;
  z-index: 2;
  overflow-anchor: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  padding: 6px 4px 6px 8px;
  margin: 0;
  cursor: pointer;
}

/* Confirm modal folder rows & "Also move/delete chats inside folders" toggle */
.rgi-modal-folder-item {
  display: flex !important;
  align-items: center !important;
  gap: 8px !important;
}

.rgi-modal-folder-item::before {
  content: "" !important;
}

.rgi-modal-folder-name {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-weight: 500;
}

.rgi-modal-folder-tag {
  font-size: 10.5px;
  font-weight: 600;
  padding: 1px 6px;
  border-radius: 999px;
  background: var(--rgi-surface-hover);
  color: var(--rgi-text-muted);
  flex-shrink: 0;
}

.rgi-modal-opt-check {
  display: flex;
  align-items: center;
  gap: 9px;
  margin: -6px 0 16px;
  padding: 8px 10px;
  border-radius: 12px;
  background: var(--rgi-danger-soft);
  color: var(--rgi-text);
  font-size: 12.5px;
  line-height: 1.35;
  cursor: pointer;
  user-select: none;
  -moz-user-select: none;
}
```

### File: src/content/styles/components-forms.css
```css
/* Shared UI primitives: checkboxes, surface panels, form controls, segmented pills & progress bar */

.rgi-checkbox {
  appearance: none !important;
  -webkit-appearance: none !important;
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  box-sizing: border-box !important;
  width: 17px !important;
  height: 17px !important;
  min-width: 17px !important;
  min-height: 17px !important;
  padding: 0 !important;
  margin: 0 !important;
  line-height: 1 !important;
  border-radius: 4px !important;
  border: 2px solid var(--rgi-text-muted) !important;
  background: transparent !important;
  color: var(--rgi-accent-fg) !important;
  box-shadow: none !important;
  cursor: pointer !important;
  position: relative !important;
  flex-shrink: 0 !important;
  transition: background-color 120ms ease, border-color 120ms ease;
}

.rgi-checkbox-sm {
  width: 16px !important;
  height: 16px !important;
  min-width: 16px !important;
  min-height: 16px !important;
}

.rgi-checkbox .rgi-svg-icon {
  opacity: 0;
  transform: scale(0.75);
  transition: opacity 110ms ease, transform 110ms ease;
  pointer-events: none;
}

.rgi-checkbox:hover:not(:disabled),
.rgi-master-toggle:hover:not(:disabled) .rgi-checkbox {
  border-color: var(--rgi-accent) !important;
}

.rgi-checkbox:focus-visible,
.rgi-master-toggle:focus-visible {
  outline: 2px solid var(--rgi-accent) !important;
  outline-offset: 2px !important;
}

.rgi-checkbox.rgi-checked,
.rgi-checkbox[aria-checked="true"],
.rgi-checkbox.rgi-mixed,
.rgi-checkbox[aria-checked="mixed"] {
  background: var(--rgi-accent) !important;
  border-color: var(--rgi-accent) !important;
  color: var(--rgi-accent-fg) !important;
}

.rgi-checkbox.rgi-checked .rgi-svg-icon,
.rgi-checkbox[aria-checked="true"] .rgi-svg-icon,
.rgi-checkbox.rgi-mixed .rgi-svg-icon,
.rgi-checkbox[aria-checked="mixed"] .rgi-svg-icon {
  opacity: 1;
  transform: scale(1);
}

/* Surface card & scrollable list base */
.rgi-panel {
  border-radius: 14px;
  background: var(--rgi-surface);
  border: 1px solid var(--rgi-border);
  box-sizing: border-box;
}

.rgi-scroll-list {
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-gutter: stable;
  scrollbar-width: thin;
  scrollbar-color: var(--rgi-text-muted) transparent;
}

/* Material 3 form controls */
.rgi-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.rgi-field-grow {
  flex: 1 1 auto;
  min-width: 0;
}

.rgi-field-label {
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: 0.02em;
  color: var(--rgi-text-muted);
}

.rgi-field-input,
.rgi-field-textarea {
  width: 100%;
  box-sizing: border-box;
  padding: 9px 12px;
  border-radius: 12px;
  border: 1px solid var(--rgi-border);
  background: var(--rgi-surface);
  color: var(--rgi-text);
  font-family: "Google Sans", Roboto, Arial, sans-serif;
  font-size: 13px;
  line-height: 1.4;
  resize: vertical;
  transition: border-color 140ms ease, box-shadow 140ms ease, background-color 140ms ease;
}

.rgi-field-input::placeholder,
.rgi-field-textarea::placeholder {
  color: var(--rgi-text-muted);
  opacity: 0.85;
}

.rgi-field-select {
  cursor: pointer;
}

.rgi-field-input:hover:not(:focus),
.rgi-field-textarea:hover:not(:focus) {
  border-color: var(--rgi-text-muted);
}

.rgi-field-input:focus,
.rgi-field-textarea:focus {
  outline: none;
  border-color: var(--rgi-accent);
  box-shadow: 0 0 0 3px var(--rgi-accent-soft);
}

.rgi-field-hint {
  font-size: 11.5px;
  color: var(--rgi-text-muted);
  line-height: 1.4;
}

.rgi-field-error {
  font-size: 12px;
  font-weight: 500;
  color: var(--rgi-danger);
  min-height: 0;
}

.rgi-field-error:empty {
  display: none;
}

/* Segmented pill control */
.rgi-segmented {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 3px;
  border-radius: 999px;
  background: var(--rgi-surface-elevated);
  border: 1px solid var(--rgi-border);
}

.rgi-segmented-btn {
  padding: 4px 10px !important;
  margin: 0 !important;
  border: none !important;
  border-radius: 999px !important;
  background: transparent !important;
  color: var(--rgi-text-muted) !important;
  font-family: inherit !important;
  font-size: 11.5px !important;
  font-weight: 500 !important;
  cursor: pointer !important;
  box-shadow: none !important;
  transition: background-color 120ms ease, color 120ms ease;
}

.rgi-segmented-btn:hover:not(.rgi-active) {
  color: var(--rgi-text) !important;
  background: var(--rgi-surface-hover) !important;
}

.rgi-segmented-btn.rgi-active {
  background: var(--rgi-accent-soft) !important;
  color: var(--rgi-accent) !important;
  font-weight: 600 !important;
}

/* Progress bar (shared by Bulk Delete toolbar & Trash purge modal) */
.rgi-tb-progress-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-size: 12px;
  font-weight: 600;
}

.rgi-tb-progress-stats {
  font-size: 11px;
  font-weight: 500;
  color: var(--rgi-text-muted);
  font-variant-numeric: tabular-nums;
}

.rgi-progress-track {
  width: 100%;
  height: 5px;
  border-radius: 999px;
  background: var(--rgi-surface-hover);
  overflow: hidden;
}

.rgi-progress-fill {
  height: 100%;
  border-radius: 999px;
  background: var(--rgi-accent);
  transition: width 200ms ease;
}
```

### File: src/content/styles/components.css
```css
/* Shared UI primitives: icons, pill badges, icon buttons & action buttons */

.rgi-svg-icon {
  display: inline-block;
  flex-shrink: 0;
  vertical-align: middle;
}

/* Pill badges */
.rgi-count-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 11.5px;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--rgi-accent-soft);
  color: var(--rgi-accent);
  font-variant-numeric: tabular-nums;
  flex-shrink: 0;
}

.rgi-pill-muted {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 20px;
  padding: 1px 7px;
  border-radius: 999px;
  background: var(--rgi-surface-hover);
  color: var(--rgi-text-muted);
  font-size: 11px;
  font-weight: 600;
  line-height: 1.4;
  font-variant-numeric: tabular-nums;
  flex-shrink: 0;
}

/* Circular icon buttons */
.rgi-icon-btn {
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  width: 26px !important;
  height: 26px !important;
  padding: 0 !important;
  margin: 0 !important;
  border: none !important;
  border-radius: 50% !important;
  background: transparent !important;
  box-shadow: none !important;
  color: var(--rgi-text-muted) !important;
  cursor: pointer !important;
  flex-shrink: 0 !important;
  transition: background-color 120ms ease, color 120ms ease;
}

.rgi-icon-btn-sm {
  width: 22px !important;
  height: 22px !important;
}

.rgi-icon-btn:hover:not(:disabled) {
  background: var(--rgi-surface-hover) !important;
  color: var(--rgi-text) !important;
}

.rgi-icon-btn:focus-visible {
  outline: 2px solid var(--rgi-accent) !important;
  outline-offset: 1px !important;
}

.rgi-icon-btn:disabled {
  opacity: 0.4 !important;
  cursor: default !important;
}

.rgi-icon-btn.rgi-spinning .rgi-svg-icon {
  animation: rgi-pulse 800ms ease-in-out infinite;
}

@keyframes rgi-pulse {
  0%, 100% { opacity: 1; transform: translateY(0); }
  50% { opacity: 0.4; transform: translateY(2px); }
}

/* Pill buttons */
.rgi-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  width: 100%;
  padding: 7px 14px;
  border-radius: 999px;
  border: 1px solid transparent;
  font-family: "Google Sans", Roboto, Arial, sans-serif;
  font-size: 12.5px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 140ms ease, border-color 140ms ease, opacity 140ms ease;
}

.rgi-btn:disabled {
  opacity: 0.42;
  cursor: not-allowed;
}

.rgi-btn-primary {
  background: var(--rgi-accent);
  color: var(--rgi-accent-fg);
}

.rgi-btn-primary:hover:not(:disabled) {
  filter: brightness(0.95);
}

.rgi-btn-danger {
  background: var(--rgi-danger);
  color: var(--rgi-danger-fg);
}

.rgi-btn-danger:hover:not(:disabled) {
  background: var(--rgi-danger-hover);
}

.rgi-btn-danger-ghost {
  background: transparent;
  color: var(--rgi-danger);
  border-color: transparent;
  padding: 7px 12px;
}

.rgi-btn-danger-ghost:hover:not(:disabled) {
  background: var(--rgi-danger-soft);
}

.rgi-btn-secondary {
  background: transparent;
  color: var(--rgi-text);
  border-color: var(--rgi-border);
}

.rgi-btn-secondary:hover:not(:disabled) {
  background: var(--rgi-surface-hover);
}

.rgi-btn-stop {
  background: var(--rgi-danger-soft);
  color: var(--rgi-danger);
  border-color: var(--rgi-danger);
}

.rgi-btn-stop:hover:not(:disabled) {
  background: var(--rgi-danger);
  color: var(--rgi-danger-fg);
}
```

### File: src/content/styles/folders-chats.css
```css
/* Folders & Subfolders module: Recent row sync, filed chat rows & pending new-chat pill */

/* Hide conversations filed into a folder from Recent */
.rgi-row-in-folder-hidden {
  display: none !important;
}

/* Temporarily renders a hidden Recent row off-screen during a programmatic SPA click */
.rgi-row-offscreen-click {
  position: fixed !important;
  left: -9999px !important;
  top: 0 !important;
  opacity: 0 !important;
  pointer-events: auto !important;
}

/* Optional folder pill badge shown in Recent when "Hide filed chats" is OFF */
.rgi-recent-folder-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  margin-left: 6px;
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--rgi-surface);
  border: 1px solid var(--rgi-border);
  font-family: "Google Sans", Roboto, Arial, sans-serif;
  font-size: 10.5px;
  font-weight: 500;
  color: var(--rgi-text-muted);
  max-width: 96px;
  flex-shrink: 0;
  vertical-align: middle;
}

.rgi-recent-folder-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  flex-shrink: 0;
  display: inline-block;
}

.rgi-recent-folder-badge-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* Nested tree children & filed chat rows */
.rgi-folder-children {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin-left: 13px;
  padding-left: 8px;
  border-left: 1px solid var(--rgi-border);
  margin-top: 2px;
  margin-bottom: 4px;
}

.rgi-folder-empty-hint {
  font-size: 11.5px;
  color: var(--rgi-text-muted);
  padding: 5px 10px;
  font-style: italic;
}

.rgi-folder-chat {
  display: flex;
  align-items: center;
  gap: 7px;
  min-height: 29px;
  padding: 4px 6px 4px 9px;
  border-radius: 999px;
  font-size: 12.5px;
  color: var(--rgi-text);
  cursor: pointer;
  user-select: none;
  -moz-user-select: none;
  transition: background-color 110ms ease, color 110ms ease;
}

.rgi-folder-chat:hover {
  background: var(--rgi-surface);
}

.rgi-folder-chat-active {
  background: var(--rgi-accent-soft);
  color: var(--rgi-accent);
  font-weight: 500;
}

.rgi-folder-chat > .rgi-svg-icon {
  color: var(--rgi-text-muted);
}

.rgi-folder-chat-active > .rgi-svg-icon {
  color: var(--rgi-accent);
}

.rgi-folder-chat-title {
  flex: 1 1 auto;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.rgi-folder-chat-remove {
  display: none !important;
}

.rgi-folder-chat:hover .rgi-folder-chat-remove,
.rgi-folder-chat:focus-within .rgi-folder-chat-remove {
  display: inline-flex !important;
}

@media (hover: none), (pointer: coarse) {
  .rgi-folder-chat-remove {
    display: inline-flex !important;
  }
}

/* Pending new-chat-in-folder floating pill */
@keyframes rgi-pill-in {
  from {
    opacity: 0;
    transform: translate(-50%, -8px);
  }
  to {
    opacity: 1;
    transform: translate(-50%, 0);
  }
}

.rgi-pending-pill {
  position: fixed !important;
  top: 14px !important;
  left: 50% !important;
  transform: translateX(-50%);
  z-index: 2147483642 !important;
  display: inline-flex !important;
  align-items: center !important;
  gap: 8px !important;
  padding: 6px 8px 6px 12px !important;
  border-radius: 999px !important;
  background: var(--rgi-surface) !important;
  color: var(--rgi-text) !important;
  border: 1px solid var(--rgi-border) !important;
  box-shadow: var(--rgi-shadow) !important;
  font-family: "Google Sans", Roboto, Arial, sans-serif !important;
  font-size: 12.5px !important;
  font-weight: 500 !important;
  max-width: min(460px, calc(100vw - 32px));
  animation: rgi-pill-in 150ms ease-out;
}

.rgi-pending-pill-text {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.rgi-pending-pill-btn {
  display: inline-flex !important;
  align-items: center !important;
  gap: 4px !important;
  padding: 4px 10px !important;
  border-radius: 999px !important;
  border: 1px solid var(--rgi-border) !important;
  background: var(--rgi-surface-elevated) !important;
  color: var(--rgi-accent) !important;
  font-family: inherit !important;
  font-size: 11.5px !important;
  font-weight: 600 !important;
  cursor: pointer !important;
  white-space: nowrap;
  transition: background-color 120ms ease, border-color 120ms ease;
}

.rgi-pending-pill-btn:hover {
  background: var(--rgi-accent-soft) !important;
  border-color: var(--rgi-accent) !important;
}

.rgi-pending-pill-close {
  width: 24px !important;
  height: 24px !important;
}
```

### File: src/content/styles/folders-modals.css
```css
/* Folder Editor Modal layout, identity preview card & circular color palette */

.rgi-modal-folder {
  max-width: 468px;
  max-height: 88vh;
  display: flex;
  flex-direction: column;
}

.rgi-modal-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-bottom: 16px;
  padding: 2px 2px 4px;
  flex: 1 1 auto;
  min-height: 0;
}

.rgi-identity-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
}

.rgi-folder-name-input {
  background: var(--rgi-surface-elevated);
}

.rgi-folder-preview-host {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.rgi-folder-preview-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  min-width: 42px;
  border-radius: 12px;
  color: #ffffff;
  font-size: 18px;
  font-weight: 700;
  flex-shrink: 0;
  box-sizing: border-box;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.14);
}

.rgi-folder-preview-emoji {
  font-size: 21px;
  border: 1px solid transparent;
  box-shadow: none;
}

.rgi-color-panel {
  padding: 10px 12px;
}

.rgi-color-grid {
  display: grid;
  grid-template-columns: repeat(9, 1fr);
  gap: 8px 6px;
  align-items: center;
  justify-items: center;
}

.rgi-color-swatch {
  width: 26px !important;
  height: 26px !important;
  padding: 0 !important;
  border-radius: 50% !important;
  border: 2px solid transparent !important;
  cursor: pointer !important;
  transition: transform 120ms ease, box-shadow 120ms ease;
}

.rgi-color-swatch:hover {
  transform: scale(1.14);
}

.rgi-color-swatch.rgi-selected {
  box-shadow: 0 0 0 2px var(--rgi-surface), 0 0 0 4px var(--rgi-accent) !important;
}

.rgi-color-custom-btn {
  position: relative;
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  background: conic-gradient(from 0deg, #e11d48, #ea580c, #ca8a04, #2e8540, #0891b2, #2e75cc, #8957e5, #e11d48);
  color: #ffffff;
  overflow: hidden;
}

.rgi-color-custom-btn .rgi-svg-icon {
  filter: drop-shadow(0 1px 1px rgba(0, 0, 0, 0.5));
  pointer-events: none;
}

.rgi-color-native-input {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  cursor: pointer;
  border: none;
  padding: 0;
}
```

### File: src/content/styles/folders-rows.css
```css
/* Folders & Subfolders module: folder rows, badges, 3-zone drag-drop & hover actions */

.rgi-folder-node {
  display: flex;
  flex-direction: column;
}

.rgi-folder-node-pending > .rgi-folder-row {
  background: var(--rgi-accent-soft);
  color: var(--rgi-accent);
}

.rgi-folder-row {
  display: flex;
  align-items: center;
  gap: 6px;
  min-height: 32px;
  padding: 4px 6px 4px 4px;
  border-radius: 999px;
  border: 1px solid transparent;
  cursor: pointer;
  user-select: none;
  -moz-user-select: none;
  color: var(--rgi-text);
  transition: background-color 120ms ease, border-color 120ms ease, color 120ms ease;
}

.rgi-folder-row-root {
  font-size: 13px;
  font-weight: 500;
}

.rgi-folder-row-sub {
  font-size: 12.5px;
  font-weight: 500;
}

.rgi-folder-row:hover {
  background: var(--rgi-surface);
}

.rgi-folder-row:focus-visible {
  outline: 2px solid var(--rgi-accent);
  outline-offset: -1px;
}

.rgi-folder-row-selected {
  background: var(--rgi-accent-soft) !important;
}

:root.rgi-dragging-chat .rgi-folder-row {
  border-color: var(--rgi-border);
  border-style: dashed;
}

.rgi-folder-row.rgi-drop-target-hover,
.rgi-folder-section-header.rgi-drop-target-hover {
  background: var(--rgi-accent-soft) !important;
  border-color: var(--rgi-accent) !important;
  border-style: solid !important;
}

.rgi-folder-row.rgi-drop-before {
  box-shadow: inset 0 2px 0 0 var(--rgi-accent) !important;
  border-color: transparent !important;
}

.rgi-folder-row.rgi-drop-after {
  box-shadow: inset 0 -2px 0 0 var(--rgi-accent) !important;
  border-color: transparent !important;
}

.rgi-folder-chevron-btn {
  width: 20px !important;
  height: 20px !important;
}

.rgi-folder-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  min-width: 20px;
  border-radius: 7px;
  color: #ffffff;
  font-size: 10.5px;
  font-weight: 700;
  line-height: 1;
  flex-shrink: 0;
  box-sizing: border-box;
  letter-spacing: 0;
}

.rgi-folder-badge-emoji {
  font-size: 12px;
  border: 1px solid transparent;
}

.rgi-sub-folder-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  flex-shrink: 0;
}

.rgi-folder-name {
  flex: 1 1 auto;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.rgi-folder-inst-dot {
  display: inline-flex;
  align-items: center;
  color: var(--rgi-text-muted);
  opacity: 0.8;
  flex-shrink: 0;
}

.rgi-folder-actions {
  display: none;
  align-items: center;
  gap: 2px;
  flex-shrink: 0;
}

.rgi-folder-row:hover .rgi-folder-actions,
.rgi-folder-row:focus-within .rgi-folder-actions {
  display: inline-flex;
}

.rgi-folder-row:not(.rgi-folder-row-selecting):hover .rgi-folder-count,
.rgi-folder-row:not(.rgi-folder-row-selecting):focus-within .rgi-folder-count,
.rgi-folder-row:not(.rgi-folder-row-selecting):hover .rgi-folder-inst-dot,
.rgi-folder-row:not(.rgi-folder-row-selecting):focus-within .rgi-folder-inst-dot {
  display: none;
}

.rgi-folder-action-btn:hover:not(:disabled) {
  background: var(--rgi-surface-hover) !important;
  color: var(--rgi-text) !important;
}

@media (hover: none), (pointer: coarse) {
  .rgi-folder-actions {
    display: inline-flex;
  }
}
```

### File: src/content/styles/folders-studio.css
```css
/* Folder Icon & Badge Style Studio + Move-to-Folder Modal */

.rgi-icon-studio {
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.rgi-icon-studio-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}

.rgi-icon-panel-body {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.rgi-icon-grid {
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  gap: 4px;
}

.rgi-icon-choice {
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  height: 34px !important;
  padding: 0 !important;
  margin: 0 !important;
  border-radius: 10px !important;
  border: 1px solid transparent !important;
  background: transparent !important;
  color: var(--rgi-text) !important;
  font-family: inherit !important;
  font-size: 12.5px !important;
  font-weight: 600 !important;
  cursor: pointer !important;
  box-shadow: none !important;
  transition: background-color 110ms ease, border-color 110ms ease, color 110ms ease;
}

.rgi-icon-choice:hover {
  background: var(--rgi-surface-hover) !important;
}

.rgi-icon-choice.rgi-selected {
  background: var(--rgi-accent-soft) !important;
  border-color: var(--rgi-accent) !important;
  color: var(--rgi-accent) !important;
}

.rgi-emoji-choice {
  font-size: 16px !important;
}

.rgi-emoji-custom-input {
  padding: 7px 13px !important;
  border-radius: 999px !important;
  font-size: 12.5px !important;
  background: var(--rgi-surface-elevated) !important;
}

/* Move-to-Folder Modal */
.rgi-modal-move {
  max-width: 440px;
  max-height: 85vh;
  display: flex;
  flex-direction: column;
}

.rgi-move-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 16px;
  max-height: min(260px, 44vh);
}

.rgi-move-option {
  display: flex !important;
  align-items: center !important;
  gap: 10px !important;
  width: 100%;
  padding: 9px 12px;
  padding-left: calc(12px + var(--rgi-depth, 0) * 18px);
  border-radius: 12px !important;
  border: 1px solid var(--rgi-border) !important;
  background: var(--rgi-surface) !important;
  color: var(--rgi-text) !important;
  font-family: "Google Sans", Roboto, Arial, sans-serif !important;
  font-size: 13px !important;
  font-weight: 500 !important;
  text-align: left;
  cursor: pointer !important;
  flex: 0 0 auto;
  box-sizing: border-box;
  transition: background-color 120ms ease, border-color 120ms ease, color 120ms ease;
}

.rgi-move-option:hover {
  background: var(--rgi-surface-hover) !important;
  border-color: var(--rgi-accent) !important;
}

.rgi-move-option-name {
  flex: 1 1 auto;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.rgi-move-option-new {
  border-style: dashed !important;
  color: var(--rgi-accent) !important;
  background: transparent !important;
}

.rgi-move-option-new:hover {
  background: var(--rgi-accent-soft) !important;
}

.rgi-move-option-unfile {
  color: var(--rgi-text-muted) !important;
  background: transparent !important;
}

.rgi-move-option-unfile:hover {
  color: var(--rgi-text) !important;
}
```

### File: src/content/styles/folders-tree.css
```css
/* Folders & Subfolders module: Material 3 sidebar card, header, sort toggle & empty state */

.rgi-folders-section {
  display: block;
  width: 100%;
  max-width: 100%;
  flex: 0 0 auto;
  overflow-anchor: none;
  margin: 4px 0 8px;
  padding: 0 8px;
  font-family: "Google Sans", Roboto, Arial, sans-serif;
  color: var(--rgi-text);
  box-sizing: border-box;
}

.rgi-folders-card {
  padding: 7px 6px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  background: transparent;
  transition: background-color 140ms ease, border-color 140ms ease;
}

.rgi-folders-card.rgi-active {
  background: var(--rgi-surface);
  border-color: var(--rgi-accent);
}

.rgi-folders-collapsed {
  padding: 5px 6px;
}

.rgi-folder-section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 2px 4px;
  border-radius: 999px;
  border: 1px solid transparent;
  transition: background-color 120ms ease, border-color 120ms ease;
}

.rgi-folder-header-left {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.rgi-folder-section-title-btn {
  display: inline-flex !important;
  align-items: center !important;
  gap: 4px !important;
  padding: 3px 8px 3px 4px !important;
  margin: 0 !important;
  border: none !important;
  border-radius: 999px !important;
  background: transparent !important;
  color: var(--rgi-text-muted) !important;
  font-family: inherit !important;
  font-size: 11px !important;
  font-weight: 700 !important;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  cursor: pointer !important;
  box-shadow: none !important;
  transition: background-color 120ms ease, color 120ms ease;
}

.rgi-folder-section-title-btn:hover {
  color: var(--rgi-text) !important;
  background: var(--rgi-surface-hover) !important;
}

.rgi-folder-header-add {
  opacity: 0.78;
}

.rgi-folder-section-header:hover .rgi-folder-header-add,
.rgi-folder-header-add:focus-visible {
  opacity: 1;
}

.rgi-folder-sort-btn {
  width: auto !important;
  min-width: 24px !important;
  padding: 0 5px !important;
  font-size: 10px !important;
  font-weight: 700 !important;
  letter-spacing: 0.02em;
  gap: 2px;
}

.rgi-folder-sort-btn.rgi-active {
  background: var(--rgi-accent-soft) !important;
  color: var(--rgi-accent) !important;
  opacity: 1 !important;
}

.rgi-folder-tree {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.rgi-folder-empty-btn {
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  gap: 6px !important;
  width: 100%;
  padding: 7px 12px !important;
  border-radius: 999px !important;
  border: 1px dashed var(--rgi-border) !important;
  background: transparent !important;
  color: var(--rgi-text-muted) !important;
  font-family: inherit !important;
  font-size: 12.5px !important;
  font-weight: 500 !important;
  cursor: pointer !important;
  transition: background-color 120ms ease, color 120ms ease, border-color 120ms ease;
}

.rgi-folder-empty-btn:hover {
  background: var(--rgi-accent-soft) !important;
  color: var(--rgi-accent) !important;
  border-color: var(--rgi-accent) !important;
}
```

### File: src/content/styles/handoff-modal.css
```css
/* Antigravity Handoff modal & Folder Editor Rule/Skill .md action chips */

.rgi-modal-handoff {
  max-width: 600px;
  max-height: 88vh;
  display: flex;
  flex-direction: column;
}

.rgi-handoff-mode-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 8px;
}

.rgi-handoff-git-pill {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11px;
  max-width: 280px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.rgi-handoff-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 10px;
}

.rgi-handoff-scopes {
  flex-wrap: wrap;
}

.rgi-handoff-turns {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 6px;
  margin-bottom: 10px;
  max-height: min(168px, 28vh);
}

.rgi-handoff-turns[hidden] {
  display: none;
}

.rgi-handoff-turn-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 8px;
  border-radius: 10px;
  cursor: pointer;
  user-select: none;
  -moz-user-select: none;
  transition: background-color 110ms ease;
}

.rgi-handoff-turn-row:hover {
  background: var(--rgi-surface-hover);
}

.rgi-handoff-turn-row.rgi-selected {
  background: var(--rgi-accent-soft);
}

.rgi-handoff-role {
  font-size: 10.5px;
  font-weight: 700;
  padding: 2px 7px;
  border-radius: 999px;
  flex-shrink: 0;
  letter-spacing: 0.02em;
}

.rgi-handoff-role-user {
  background: var(--rgi-surface-hover);
  color: var(--rgi-text);
}

.rgi-handoff-role-model {
  background: var(--rgi-accent-soft);
  color: var(--rgi-accent);
}

.rgi-handoff-turn-preview {
  flex: 1 1 auto;
  min-width: 0;
  font-size: 12.5px;
  color: var(--rgi-text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.rgi-handoff-inst-toggle {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 10px;
  margin-bottom: 10px;
  border-radius: 12px;
  background: var(--rgi-surface);
  border: 1px solid var(--rgi-border);
  font-size: 12.5px;
  color: var(--rgi-text);
  cursor: pointer;
  user-select: none;
  -moz-user-select: none;
}

.rgi-handoff-inst-toggle:hover {
  background: var(--rgi-surface-hover);
}

.rgi-handoff-preview-field {
  flex: 1 1 auto;
  min-height: 0;
  margin-bottom: 14px;
}

.rgi-handoff-preview {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
  line-height: 1.48;
  min-height: 185px;
  max-height: 36vh;
  resize: vertical;
}

/* Folder header right actions (Sort + Handoff spark + New folder +) */
.rgi-folder-header-right {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  flex-shrink: 0;
}

/* Folder Editor Rule/Skill .md & Up/Down action chips */
.rgi-field-label-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}

.rgi-md-chip-group {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex-wrap: wrap;
}

.rgi-md-chip-btn {
  display: inline-flex !important;
  align-items: center !important;
  gap: 4px !important;
  padding: 2px 8px !important;
  margin: 0 !important;
  border-radius: 999px !important;
  border: 1px solid var(--rgi-border) !important;
  background: var(--rgi-surface) !important;
  color: var(--rgi-text-muted) !important;
  font-family: inherit !important;
  font-size: 11px !important;
  font-weight: 600 !important;
  cursor: pointer !important;
  box-shadow: none !important;
  transition: background-color 110ms ease, color 110ms ease, border-color 110ms ease, opacity 110ms ease;
}

.rgi-md-chip-btn:hover:not(:disabled) {
  background: var(--rgi-accent-soft) !important;
  border-color: var(--rgi-accent) !important;
  color: var(--rgi-accent) !important;
}

.rgi-md-chip-btn:disabled {
  opacity: 0.4 !important;
  cursor: not-allowed !important;
}
```

### File: src/content/styles/handoff-triggers.css
```css
/* Unified bottom-right Material 3 dock (Telemetry bar + Segmented Action bar, equal width & height) */

.rgi-bottom-dock {
  position: fixed !important;
  right: 20px !important;
  bottom: 18px !important;
  z-index: 2147483640 !important;
  display: inline-flex !important;
  flex-direction: column !important;
  align-items: stretch !important;
  gap: 6px !important;
  pointer-events: none;
}

.rgi-telemetry-pill,
.rgi-fab-dock {
  width: 100% !important;
  height: 34px !important;
  min-height: 34px !important;
  box-sizing: border-box !important;
  display: inline-flex !important;
  align-items: center !important;
  justify-content: space-between !important;
  border-radius: 999px !important;
  border: 1px solid var(--rgi-border) !important;
  background: var(--rgi-surface) !important;
  box-shadow: var(--rgi-shadow) !important;
  pointer-events: auto;
}

.rgi-telemetry-pill {
  padding: 0 12px !important;
  gap: 10px !important;
  opacity: 0.9;
  transition: opacity 140ms ease, border-color 140ms ease;
}

.rgi-telemetry-pill:hover {
  opacity: 1;
}

.rgi-telemetry-pill[hidden],
.rgi-telemetry-slot[hidden],
.rgi-telemetry-sep[hidden],
.rgi-fab-dock[hidden] {
  display: none !important;
}

.rgi-telemetry-slot {
  display: inline-flex !important;
  align-items: center !important;
}

.rgi-telemetry-sep {
  width: 1px !important;
  height: 14px !important;
  background: var(--rgi-border) !important;
  flex-shrink: 0 !important;
}

.rgi-fab-dock {
  padding: 2px 3px !important;
  gap: 0 !important;
}

.rgi-seg-sep {
  width: 1px !important;
  height: 16px !important;
  background: var(--rgi-border) !important;
  margin: 0 2px !important;
  flex-shrink: 0 !important;
}

.rgi-handoff-fab {
  flex: 1 1 auto !important;
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  gap: 6px !important;
  height: 28px !important;
  padding: 0 11px !important;
  margin: 0 !important;
  border-radius: 999px !important;
  border: none !important;
  background: transparent !important;
  color: var(--rgi-text) !important;
  font-family: "Google Sans", Roboto, Arial, sans-serif !important;
  font-size: 12px !important;
  font-weight: 600 !important;
  line-height: 1.2 !important;
  cursor: pointer !important;
  box-shadow: none !important;
  transition: background-color 140ms ease, color 140ms ease;
}

.rgi-handoff-fab.rgi-outline-fab {
  flex: 0 0 auto !important;
  padding: 0 10px !important;
}

.rgi-handoff-fab[hidden] {
  display: none !important;
}

.rgi-handoff-fab:disabled {
  opacity: 0.55 !important;
  cursor: wait !important;
}

.rgi-handoff-fab > .rgi-svg-icon {
  color: var(--rgi-accent);
}

.rgi-github-fab:not(.rgi-linked) > .rgi-svg-icon {
  color: var(--rgi-text-muted);
}

.rgi-handoff-fab:hover:not(:disabled) {
  background: var(--rgi-accent-soft) !important;
  color: var(--rgi-accent) !important;
}

.rgi-handoff-fab:hover:not(:disabled) > .rgi-svg-icon {
  color: var(--rgi-accent);
}

.rgi-handoff-fab:focus-visible {
  outline: 2px solid var(--rgi-accent);
  outline-offset: -2px;
}

@keyframes rgi-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.rgi-github-fab.rgi-spinning > .rgi-svg-icon {
  animation: rgi-spin 850ms linear infinite;
}

.rgi-modal-github {
  max-width: 440px;
}

/* Responsive / Firefox Android: keep bottom composer & Send button unobstructed */
@media (max-width: 768px), (pointer: coarse) {
  .rgi-bottom-dock {
    top: 10px !important;
    right: 10px !important;
    bottom: auto !important;
    max-width: calc(100vw - 72px) !important;
  }

  .rgi-handoff-fab-label {
    display: none !important;
  }

  .rgi-handoff-fab {
    padding: 0 8px !important;
  }

  .rgi-telemetry-pill {
    padding: 0 8px !important;
    gap: 6px !important;
  }
}
```

### File: src/content/styles/layout-mode.css
```css
/* Customizable Reading Width (Wide / Full) & Distraction-Free Zen Mode */

:root.rgi-width-wide conversation-container,
:root.rgi-width-wide .conversation-container,
:root.rgi-width-wide .chat-history-scroll-container .conversation-container,
:root.rgi-width-wide user-query,
:root.rgi-width-wide model-response,
:root.rgi-width-wide .response-container,
:root.rgi-width-wide input-container,
:root.rgi-width-wide .input-area-container {
  max-width: min(1140px, 88vw) !important;
  width: 100% !important;
}

:root.rgi-width-full conversation-container,
:root.rgi-width-full .conversation-container,
:root.rgi-width-full .chat-history-scroll-container .conversation-container,
:root.rgi-width-full user-query,
:root.rgi-width-full model-response,
:root.rgi-width-full .response-container,
:root.rgi-width-full input-container,
:root.rgi-width-full .input-area-container {
  max-width: min(1600px, 96vw) !important;
  width: 100% !important;
}

/* Zen Mode: hide sidebar & chrome distractions */
:root.rgi-zen-mode bard-sidenav,
:root.rgi-zen-mode side-navigation-content,
:root.rgi-zen-mode mat-sidenav,
:root.rgi-zen-mode [data-test-id="side-nav"],
:root.rgi-zen-mode .rgi-bottom-dock,
:root.rgi-zen-mode upsell-button,
:root.rgi-zen-mode .hallucination-disclaimer {
  display: none !important;
}

:root.rgi-zen-mode mat-sidenav-content,
:root.rgi-zen-mode .mat-drawer-content {
  margin-left: 0 !important;
  width: 100% !important;
}

.rgi-zen-exit-btn {
  position: fixed !important;
  top: 12px !important;
  right: 14px !important;
  z-index: 2147483641 !important;
  padding: 5px 12px !important;
  border-radius: 999px !important;
  border: 1px solid var(--rgi-border) !important;
  background: var(--rgi-surface) !important;
  color: var(--rgi-text-muted) !important;
  font-family: "Google Sans", Roboto, Arial, sans-serif !important;
  font-size: 11.5px !important;
  font-weight: 600 !important;
  cursor: pointer !important;
  opacity: 0.55;
  box-shadow: var(--rgi-shadow) !important;
  transition: opacity 150ms ease, border-color 150ms ease, color 150ms ease;
}

.rgi-zen-exit-btn:hover,
.rgi-zen-exit-btn:focus-visible {
  opacity: 1;
  border-color: var(--rgi-accent) !important;
  color: var(--rgi-accent) !important;
}

@media (hover: none), (pointer: coarse) {
  .rgi-zen-exit-btn {
    opacity: 0.88;
  }
}

.rgi-zen-exit-btn[hidden] {
  display: none !important;
}
```

### File: src/content/styles/outline.css
```css
/* Jump to Turn floating chat outline popover (Alt+Shift+O) */

.rgi-outline-popover {
  position: fixed !important;
  right: 20px !important;
  bottom: 100px !important;
  z-index: 2147483641 !important;
  width: min(340px, calc(100vw - 32px));
  max-height: min(420px, 60vh);
  display: flex;
  flex-direction: column;
  padding: 0 !important;
  overflow: hidden;
  border-radius: 16px !important;
  box-shadow: var(--rgi-shadow) !important;
  background: var(--rgi-surface-elevated) !important;
}

.rgi-outline-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 12px 10px 14px;
  border-bottom: 1px solid var(--rgi-border);
}

.rgi-outline-title {
  font-size: 12.5px;
  font-weight: 700;
  color: var(--rgi-text);
}

.rgi-outline-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 6px;
  overflow-y: auto;
}

.rgi-outline-row {
  display: flex !important;
  align-items: center !important;
  gap: 8px !important;
  width: 100% !important;
  padding: 7px 8px !important;
  margin: 0 !important;
  border: none !important;
  border-radius: 10px !important;
  background: transparent !important;
  color: var(--rgi-text) !important;
  text-align: left !important;
  font-family: inherit !important;
  cursor: pointer !important;
  box-shadow: none !important;
  transition: background-color 100ms ease;
}

.rgi-outline-row:hover {
  background: var(--rgi-accent-soft) !important;
}

.rgi-outline-num {
  min-width: 20px;
  height: 20px;
  padding: 0 5px;
  border-radius: 999px;
  background: var(--rgi-surface);
  border: 1px solid var(--rgi-border);
  color: var(--rgi-text-muted);
  font-size: 10.5px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.rgi-outline-text {
  flex: 1 1 auto;
  min-width: 0;
  font-size: 12.5px;
  color: var(--rgi-text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.rgi-outline-foot {
  padding: 6px 14px;
  border-top: 1px solid var(--rgi-border);
  background: var(--rgi-surface);
  font-size: 11px;
  color: var(--rgi-text-muted);
}

.rgi-turn-highlight {
  outline: 2px solid var(--rgi-accent) !important;
  outline-offset: 4px !important;
  border-radius: 12px !important;
  transition: outline-color 250ms ease;
}
```

### File: src/content/styles/overlays.css
```css
/* Shared Material 3 overlays: modal dialogs (src/shared/modal.js) & toast pills (src/shared/feedback.js) */

@keyframes rgi-modal-in {
  from {
    opacity: 0;
    transform: translateY(6px) scale(0.985);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.rgi-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 2147483640;
  background: rgba(0, 0, 0, 0.56);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  backdrop-filter: blur(2px);
}

.rgi-modal {
  width: 100%;
  max-width: 440px;
  max-height: 90dvh;
  overflow-y: auto;
  border-radius: 22px;
  padding: 20px 22px 18px;
  background: var(--rgi-surface-elevated);
  color: var(--rgi-text);
  border: 1px solid var(--rgi-border);
  box-shadow: var(--rgi-shadow);
  font-family: "Google Sans", Roboto, Arial, sans-serif;
  box-sizing: border-box;
  animation: rgi-modal-in 140ms ease-out;
}

.rgi-modal-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 14px;
}

.rgi-modal-head-main {
  display: flex;
  align-items: center;
  gap: 11px;
  min-width: 0;
  flex: 1 1 auto;
}

.rgi-modal-head-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 11px;
  flex-shrink: 0;
}

.rgi-modal-head-icon-accent {
  background: var(--rgi-accent-soft);
  color: var(--rgi-accent);
}

.rgi-modal-head-icon-danger {
  background: var(--rgi-danger-soft);
  color: var(--rgi-danger);
}

.rgi-modal-head-icon-neutral {
  background: var(--rgi-surface);
  color: var(--rgi-text-muted);
  border: 1px solid var(--rgi-border);
}

.rgi-modal-head-copy {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.rgi-modal-head-right {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

.rgi-modal-title {
  margin: 0;
  font-size: 17px;
  font-weight: 600;
  line-height: 1.25;
  color: var(--rgi-text);
}

.rgi-modal-subtitle {
  margin: 0;
  font-size: 12px;
  line-height: 1.35;
  color: var(--rgi-text-muted);
}

.rgi-modal-desc {
  margin: 0 0 14px;
  font-size: 13px;
  line-height: 1.45;
  color: var(--rgi-text-muted);
}

.rgi-modal-list {
  margin: 0 0 16px;
  padding: 10px 12px;
  list-style: none;
  border-radius: 14px;
  background: var(--rgi-surface);
  border: 1px solid var(--rgi-border);
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-height: min(165px, 36vh);
}

.rgi-modal-item {
  flex: 0 0 auto;
  font-size: 13px;
  line-height: 1.4;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.rgi-modal-item::before {
  content: "• ";
  color: var(--rgi-text-muted);
}

.rgi-modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}

.rgi-modal-actions .rgi-btn {
  width: auto;
  padding: 8px 16px;
}

.rgi-modal-actions-split {
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
}

.rgi-modal-actions-left,
.rgi-modal-actions-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

/* Toast notification — Material 3 pill */
@keyframes rgi-toast-in {
  from {
    opacity: 0;
    transform: translate(-50%, 8px);
  }
  to {
    opacity: 1;
    transform: translate(-50%, 0);
  }
}

.rgi-toast {
  position: fixed !important;
  bottom: 22px !important;
  left: 50% !important;
  transform: translateX(-50%);
  z-index: 2147483645 !important;
  max-width: min(460px, calc(100vw - 32px));
  display: inline-flex !important;
  align-items: center !important;
  gap: 10px !important;
  padding: 8px 10px 8px 12px !important;
  border-radius: 999px !important;
  background: var(--rgi-surface) !important;
  color: var(--rgi-text) !important;
  border: 1px solid var(--rgi-border) !important;
  box-shadow: var(--rgi-shadow) !important;
  font-family: "Google Sans", Roboto, Arial, sans-serif !important;
  font-size: 13px !important;
  font-weight: 500 !important;
  line-height: 1.35 !important;
  box-sizing: border-box !important;
  animation: rgi-toast-in 160ms ease-out;
}

.rgi-toast-badge {
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  width: 22px !important;
  height: 22px !important;
  border-radius: 50% !important;
  flex-shrink: 0 !important;
}

.rgi-toast-badge-success {
  background: var(--rgi-success-soft) !important;
  color: var(--rgi-success) !important;
}

.rgi-toast-badge-error {
  background: var(--rgi-danger-soft) !important;
  color: var(--rgi-danger) !important;
}

.rgi-toast-badge-info {
  background: var(--rgi-accent-soft) !important;
  color: var(--rgi-accent) !important;
}

.rgi-toast-text {
  color: var(--rgi-text) !important;
  min-width: 0;
}

.rgi-toast-close {
  width: 26px !important;
  height: 26px !important;
}
```

### File: src/content/styles/palette.css
```css
/* Quick Search & Command Palette (Alt+Shift+K) */

.rgi-modal-palette {
  max-width: 560px !important;
  padding: 0 !important;
  overflow: hidden;
  align-self: flex-start;
  margin-top: min(11vh, 96px);
}

.rgi-palette-search-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 16px;
  border-bottom: 1px solid var(--rgi-border);
  color: var(--rgi-accent);
}

.rgi-palette-input {
  flex: 1 1 auto;
  min-width: 0;
  border: none !important;
  outline: none !important;
  background: transparent !important;
  color: var(--rgi-text) !important;
  font-family: inherit !important;
  font-size: 14.5px !important;
  font-weight: 500 !important;
  padding: 0 !important;
  box-shadow: none !important;
}

.rgi-palette-input::placeholder {
  color: var(--rgi-text-muted);
  font-weight: 400;
}

.rgi-palette-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 8px;
  max-height: min(380px, 52vh);
}

.rgi-palette-row {
  display: flex !important;
  align-items: center !important;
  gap: 10px !important;
  width: 100% !important;
  padding: 8px 10px !important;
  margin: 0 !important;
  border: none !important;
  border-radius: 12px !important;
  background: transparent !important;
  color: var(--rgi-text) !important;
  text-align: left !important;
  font-family: inherit !important;
  cursor: pointer !important;
  box-shadow: none !important;
  transition: background-color 90ms ease;
}

.rgi-palette-row.rgi-active,
.rgi-palette-row:hover {
  background: var(--rgi-accent-soft) !important;
}

.rgi-palette-item-icon {
  width: 24px;
  height: 24px;
  border-radius: 8px;
  background: var(--rgi-surface);
  border: 1px solid var(--rgi-border);
  color: var(--rgi-text-muted);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.rgi-palette-copy {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.rgi-palette-title {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--rgi-text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.rgi-palette-sub {
  font-size: 11.5px;
  color: var(--rgi-text-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.rgi-palette-kind {
  font-size: 10.5px;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--rgi-surface);
  border: 1px solid var(--rgi-border);
  color: var(--rgi-text-muted);
  flex-shrink: 0;
}

.rgi-palette-kbd {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10.5px;
  padding: 2px 6px;
  border-radius: 6px;
  background: var(--rgi-surface);
  border: 1px solid var(--rgi-border);
  color: var(--rgi-text-muted);
  flex-shrink: 0;
}

.rgi-palette-empty {
  padding: 24px 12px;
  text-align: center;
  font-size: 13px;
  color: var(--rgi-text-muted);
}

.rgi-palette-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 16px;
  border-top: 1px solid var(--rgi-border);
  background: var(--rgi-surface);
  font-size: 11px;
  color: var(--rgi-text-muted);
}
```

### File: src/content/styles/prompts.css
```css
/* Prompt Snippets Library modal (Alt+Shift+P) */

.rgi-modal-prompts {
  max-width: 600px;
  max-height: 86vh;
  display: flex;
  flex-direction: column;
}

.rgi-prompts-toolbar {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
}

.rgi-prompts-toolbar .rgi-field-input {
  flex: 1 1 auto;
}

.rgi-prompts-form {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  margin-bottom: 10px;
}

.rgi-prompts-form[hidden] {
  display: none;
}

.rgi-prompts-form-row {
  display: flex;
  gap: 8px;
}

.rgi-prompts-form-row .rgi-field-input {
  flex: 1 1 auto;
}

.rgi-prompts-cat-input {
  max-width: 140px;
}

.rgi-prompts-body {
  min-height: 84px;
  resize: vertical;
}

.rgi-prompts-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-height: min(380px, 50vh);
}

.rgi-prompt-card {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 14px;
  border: 1px solid var(--rgi-border);
  background: var(--rgi-surface);
}

.rgi-prompt-card-main {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.rgi-prompt-card-top {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.rgi-prompt-card-title {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--rgi-text);
}

.rgi-prompt-card-preview {
  margin: 0;
  font-size: 12px;
  line-height: 1.45;
  color: var(--rgi-text-muted);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.rgi-prompt-card-actions {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
}

.rgi-prompt-insert-btn {
  padding: 5px 12px !important;
  font-size: 12px !important;
}

.rgi-prompts-empty {
  padding: 24px 12px;
  text-align: center;
  font-size: 13px;
  color: var(--rgi-text-muted);
}
```

### File: src/content/styles/stealth.css
```css
/* Stealth deletion engine: hide Gemini overlays, backdrops, focus rings & snackbars */

.rgi-force-actions .conversation-actions-container,
.rgi-force-actions [data-test-id="actions-menu-button"],
.rgi-force-actions .conversation-actions-menu-button,
.rgi-force-actions button[aria-haspopup="menu"],
.rgi-force-actions .mat-mdc-menu-trigger {
  display: inline-flex !important;
  opacity: 1 !important;
  visibility: visible !important;
  pointer-events: auto !important;
}

:root.rgi-stealth-deleting .cdk-overlay-backdrop {
  opacity: 0 !important;
  pointer-events: none !important;
}

:root.rgi-stealth-deleting .cdk-overlay-container,
:root.rgi-stealth-deleting .mat-mdc-menu-panel:not([data-rgi-owned="true"]),
:root.rgi-stealth-deleting mat-dialog-container:not([data-rgi-owned="true"]),
:root.rgi-stealth-deleting message-dialog:not([data-rgi-owned="true"]),
:root.rgi-stealth-deleting [popover]:popover-open:not([data-rgi-owned="true"]),
:root.rgi-stealth-deleting dialog[open]:not([data-rgi-owned="true"]),
:root.rgi-stealth-deleting .rgi-force-actions .conversation-actions-container,
:root.rgi-stealth-deleting .rgi-force-actions [data-test-id="actions-menu-button"],
:root.rgi-stealth-deleting .rgi-force-actions .conversation-actions-menu-button,
:root.rgi-stealth-deleting .rgi-force-actions button[aria-haspopup="menu"],
:root.rgi-stealth-deleting .rgi-force-actions .mat-mdc-menu-trigger {
  opacity: 0 !important;
  pointer-events: auto !important;
}

:root.rgi-stealth-deleting.cdk-global-scrollblock {
  position: static !important;
  top: auto !important;
}

:root.rgi-stealth-deleting :focus:not([data-rgi-owned="true"]) {
  outline: none !important;
  box-shadow: none !important;
}

:root.rgi-suppress-gemini-snackbars mat-snack-bar-container,
:root.rgi-suppress-gemini-snackbars .mat-mdc-snack-bar-container,
:root.rgi-suppress-gemini-snackbars simple-snack-bar {
  opacity: 0 !important;
  pointer-events: none !important;
}

/* Optimistically collapse rows pending permanent deletion while keeping them attached */
.rgi-row-pending-delete {
  opacity: 0 !important;
  height: 0 !important;
  min-height: 0 !important;
  max-height: 0 !important;
  margin-top: 0 !important;
  margin-bottom: 0 !important;
  padding-top: 0 !important;
  padding-bottom: 0 !important;
  border-width: 0 !important;
  overflow: hidden !important;
  pointer-events: none !important;
  transition: opacity 140ms ease, max-height 160ms ease, height 160ms ease !important;
}

/* Keep the active target row invisible (opacity: 0) with a real box while Angular opens its menu */
.rgi-row-pending-delete.rgi-force-actions {
  height: auto !important;
  min-height: 36px !important;
  max-height: none !important;
  overflow: visible !important;
  pointer-events: auto !important;
  transition: none !important;
}
```

### File: src/content/styles/tags.css
```css
/* Cross-folder Chat Tags modal (Alt+Shift+T) */

.rgi-modal-tags {
  max-width: 460px;
}

.rgi-tags-chip-list {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  min-height: 28px;
  align-items: center;
}

.rgi-tags-add-row {
  display: flex;
  gap: 8px;
  margin-bottom: 14px;
}

.rgi-tags-add-row .rgi-field-input {
  flex: 1 1 auto;
}

.rgi-tag-chip {
  display: inline-flex !important;
  align-items: center !important;
  gap: 5px !important;
  padding: 4px 10px !important;
  margin: 0 !important;
  border-radius: 999px !important;
  border: 1px solid var(--rgi-border) !important;
  background: var(--rgi-surface) !important;
  color: var(--rgi-text) !important;
  font-family: inherit !important;
  font-size: 12px !important;
  font-weight: 600 !important;
  cursor: pointer !important;
  box-shadow: none !important;
  transition: background-color 110ms ease, border-color 110ms ease, color 110ms ease;
}

.rgi-tag-chip:hover {
  border-color: var(--rgi-accent) !important;
  color: var(--rgi-accent) !important;
}

.rgi-tag-chip-active {
  background: var(--rgi-accent-soft) !important;
  border-color: var(--rgi-accent) !important;
  color: var(--rgi-accent) !important;
}

.rgi-tags-empty {
  font-size: 12px;
  color: var(--rgi-text-muted);
}
```

### File: src/content/styles/token-counter.css
```css
/* Live Token Counter telemetry segment */

.rgi-token-pill {
  display: inline-flex !important;
  align-items: center !important;
  color: var(--rgi-text-muted) !important;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace !important;
  font-size: 11px !important;
  font-weight: 600 !important;
  line-height: 1 !important;
  white-space: nowrap !important;
  user-select: none;
  -moz-user-select: none;
}

.rgi-token-pill[hidden] {
  display: none !important;
}
```

### File: src/content/styles/tokens.css
```css
/* Groupir — Material 3 theme tokens for gemini.google.com/app */

:root.rgi-theme-light {
  --rgi-surface: #f0f4f9;
  --rgi-surface-elevated: #ffffff;
  --rgi-surface-hover: #e4eaf3;
  --rgi-border: rgba(31, 31, 31, 0.14);
  --rgi-text: #1f1f1f;
  --rgi-text-muted: #5f6368;
  --rgi-accent: #0b57d0;
  --rgi-accent-soft: rgba(11, 87, 208, 0.12);
  --rgi-accent-fg: #ffffff;
  --rgi-danger: #b3261e;
  --rgi-danger-hover: #8c1d18;
  --rgi-danger-fg: #ffffff;
  --rgi-danger-soft: rgba(179, 38, 30, 0.12);
  --rgi-success: #146c2e;
  --rgi-success-soft: rgba(20, 108, 46, 0.12);
  --rgi-shadow: 0 6px 24px rgba(0, 0, 0, 0.16);
}

:root.rgi-theme-dark {
  --rgi-surface: #282a2c;
  --rgi-surface-elevated: #1e1f20;
  --rgi-surface-hover: #333538;
  --rgi-border: rgba(227, 227, 227, 0.14);
  --rgi-text: #e3e3e3;
  --rgi-text-muted: #9aa0a6;
  --rgi-accent: #8ab4f8;
  --rgi-accent-soft: rgba(138, 180, 248, 0.16);
  --rgi-accent-fg: #062e6f;
  --rgi-danger: #f28b82;
  --rgi-danger-hover: #f6aea9;
  --rgi-danger-fg: #5c100c;
  --rgi-danger-soft: rgba(242, 139, 130, 0.16);
  --rgi-success: #81c995;
  --rgi-success-soft: rgba(129, 201, 149, 0.16);
  --rgi-shadow: 0 8px 28px rgba(0, 0, 0, 0.48);
}

.rgi-sr-only {
  position: absolute !important;
  width: 1px !important;
  height: 1px !important;
  padding: 0 !important;
  margin: -1px !important;
  overflow: hidden !important;
  clip: rect(0, 0, 0, 0) !important;
  white-space: nowrap !important;
  border: 0 !important;
}

@media (prefers-reduced-motion: reduce) {
  .rgi-modal-backdrop,
  .rgi-modal,
  .rgi-toast,
  .rgi-pending-pill,
  .rgi-turn-highlight,
  .rgi-palette-row,
  .rgi-handoff-fab,
  .rgi-btn,
  .rgi-icon-btn {
    animation: none !important;
    transition: none !important;
  }
}
```

### File: src/content/styles/trash.css
```css
/* Trash / Recycle Bin module: hidden rows, Material 3 sidebar pill trigger & Trash modal */

.rgi-row-in-trash-hidden {
  display: none !important;
}

.rgi-trash-section {
  display: block;
  width: 100%;
  max-width: 100%;
  flex: 0 0 auto;
  overflow-anchor: none;
  margin: 0 0 8px;
  padding: 0 8px;
  box-sizing: border-box;
  font-family: "Google Sans", Roboto, Arial, sans-serif;
}

.rgi-trash-trigger {
  display: flex !important;
  align-items: center !important;
  gap: 8px !important;
  width: 100%;
  padding: 7px 11px !important;
  margin: 0 !important;
  border: 1px solid var(--rgi-border) !important;
  border-radius: 999px !important;
  background: transparent !important;
  box-shadow: none !important;
  color: var(--rgi-text-muted) !important;
  font-family: inherit !important;
  font-size: 12.5px !important;
  font-weight: 500 !important;
  cursor: pointer !important;
  box-sizing: border-box;
  transition: background-color 120ms ease, color 120ms ease, border-color 120ms ease;
}

.rgi-trash-trigger:hover {
  background: var(--rgi-surface) !important;
  color: var(--rgi-text) !important;
}

.rgi-trash-trigger.rgi-active {
  background: var(--rgi-surface) !important;
  border-color: var(--rgi-accent) !important;
  color: var(--rgi-text) !important;
}

:root.rgi-dragging-chat .rgi-trash-trigger {
  border-style: dashed !important;
  border-color: var(--rgi-danger) !important;
}

.rgi-trash-trigger.rgi-drop-target-hover {
  background: var(--rgi-danger-soft) !important;
  border-color: var(--rgi-danger) !important;
  border-style: solid !important;
  color: var(--rgi-danger) !important;
}

.rgi-trash-trigger.rgi-trash-nonempty {
  color: var(--rgi-text) !important;
}

.rgi-trash-trigger-label {
  flex: 1 1 auto;
  text-align: left;
  min-width: 0;
}

.rgi-trash-count-pill {
  font-size: 11px;
  font-weight: 600;
  padding: 1px 7px;
  border-radius: 999px;
  background: var(--rgi-danger-soft);
  color: var(--rgi-danger);
  font-variant-numeric: tabular-nums;
}

.rgi-trash-policy-tag {
  font-size: 10.5px;
  font-weight: 500;
  color: var(--rgi-text-muted);
  opacity: 0.85;
}

/* Trash Modal (shell, header, panel & scrollbar shared in components.css) */
.rgi-modal-trash {
  max-width: 492px;
  max-height: 85vh;
  display: flex;
  flex-direction: column;
}

.rgi-trash-policy-select {
  padding: 5px 10px;
  border-radius: 999px;
  border: 1px solid var(--rgi-border);
  background: var(--rgi-surface);
  color: var(--rgi-text);
  font-family: inherit;
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
  transition: border-color 120ms ease, background-color 120ms ease;
}

.rgi-trash-policy-select:hover:not(:disabled) {
  background: var(--rgi-surface-hover);
}

.rgi-trash-policy-select:focus {
  outline: none;
  border-color: var(--rgi-accent);
  box-shadow: 0 0 0 3px var(--rgi-accent-soft);
}

.rgi-trash-progress-box {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px;
}

.rgi-trash-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 28px 16px;
  margin-bottom: 16px;
  color: var(--rgi-text-muted);
  gap: 6px;
}

.rgi-trash-empty-title {
  margin: 4px 0 0;
  font-size: 14px;
  font-weight: 600;
  color: var(--rgi-text);
}

.rgi-trash-empty-sub {
  margin: 0;
  font-size: 12.5px;
  line-height: 1.4;
  max-width: 320px;
}

.rgi-trash-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 14px;
  max-height: min(320px, 48vh);
}

.rgi-trash-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 12px;
  border-radius: 12px;
  background: var(--rgi-surface);
  border: 1px solid var(--rgi-border);
  flex: 0 0 auto;
}

.rgi-trash-chat-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  color: var(--rgi-text-muted);
  flex-shrink: 0;
}

.rgi-trash-item-copy {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.rgi-trash-item-title {
  font-size: 13px;
  font-weight: 500;
  color: var(--rgi-text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.rgi-trash-item-meta {
  font-size: 11.5px;
  color: var(--rgi-text-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.rgi-trash-item-actions {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  flex-shrink: 0;
}

.rgi-trash-del-btn:hover {
  background: var(--rgi-danger-soft) !important;
  color: var(--rgi-danger) !important;
}

.rgi-trash-unloaded-hint {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 14px;
  padding: 8px 12px;
  border-radius: 12px;
  background: var(--rgi-accent-soft);
  color: var(--rgi-text);
  font-size: 12px;
}

.rgi-link-btn {
  padding: 4px 10px !important;
  border-radius: 999px !important;
  border: 1px solid var(--rgi-accent) !important;
  background: transparent !important;
  color: var(--rgi-accent) !important;
  font-family: inherit !important;
  font-size: 11.5px !important;
  font-weight: 600 !important;
  cursor: pointer !important;
  white-space: nowrap;
  flex-shrink: 0;
  transition: background-color 120ms ease, color 120ms ease;
}

.rgi-link-btn:hover {
  background: var(--rgi-accent) !important;
  color: var(--rgi-accent-fg) !important;
}
```

### File: src/content/styles/usage-limits.css
```css
/* Usage Limits (5h & Weekly) inline dual-gauge segment */

.rgi-usage-pill {
  display: inline-flex !important;
  align-items: center !important;
  gap: 8px !important;
  padding: 0 !important;
  margin: 0 !important;
  border: none !important;
  background: transparent !important;
  color: var(--rgi-text-muted) !important;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace !important;
  font-size: 11px !important;
  font-weight: 600 !important;
  line-height: 1 !important;
  cursor: pointer !important;
  user-select: none;
  -moz-user-select: none;
  box-shadow: none !important;
  transition: color 140ms ease;
}

.rgi-usage-pill:hover {
  color: var(--rgi-text) !important;
}

.rgi-usage-row {
  display: inline-flex !important;
  align-items: center !important;
  gap: 5px !important;
  white-space: nowrap !important;
}

.rgi-usage-lbl {
  color: var(--rgi-text-muted);
}

.rgi-usage-track {
  display: block !important;
  width: 34px;
  height: 5px;
  border-radius: 999px;
  background: var(--rgi-surface-hover);
  overflow: hidden;
  flex-shrink: 0;
}

.rgi-usage-fill {
  display: block !important;
  height: 100%;
  min-width: 2px;
  border-radius: 999px;
  background: var(--rgi-accent);
  transition: width 220ms ease;
}

.rgi-usage-fill.rgi-usage-warn {
  background: #d97706;
}

.rgi-usage-fill.rgi-usage-danger {
  background: var(--rgi-danger);
}

.rgi-usage-pct {
  color: var(--rgi-text);
}

.rgi-usage-pill[hidden] {
  display: none !important;
}
```

### File: src/features/bulk-delete/confirm-modal.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon, createModalDialog, buildModalHeader } = root.dom;
  const UI_ICONS = root.icons.UI;

  // Builds the scrollable confirmation modal for both Trash soft-delete and Direct permanent delete
  function buildConfirmDeleteModal(ctrl, { targetConvs, targetFolders }) {
    const foldersApi = root.features?.folders;
    const trashApi = root.features?.trash;
    const useTrash = Boolean(trashApi?.isEnabled());

    const fCount = targetFolders.length;
    const cCount = targetConvs.length;
    const folderIds = targetFolders.map(({ folder }) => folder.id);
    const selectedConvIdSet = new Set(targetConvs.map((c) => c.id));
    const folderFiledItems =
      fCount > 0
        ? foldersApi.getItemsInSelectedFolders(folderIds).filter((item) => !selectedConvIdSet.has(item.id))
        : [];

    const previewItems = [];
    for (const { folder, depth } of targetFolders) {
      const pathLabel = foldersApi.getFolderPathLabel(folder.id);
      previewItems.push(
        el(
          'li',
          { className: 'rgi-modal-item rgi-modal-folder-item', attrs: { title: pathLabel } },
          [
            foldersApi.buildFolderBadge(folder, depth, 'sm'),
            el('span', { className: 'rgi-modal-folder-name', text: pathLabel }),
            el('span', { className: 'rgi-modal-folder-tag', text: 'Folder' }),
          ]
        )
      );
    }
    for (const item of targetConvs) {
      previewItems.push(
        el('li', { className: 'rgi-modal-item', text: item.title, attrs: { title: item.title } })
      );
    }

    let alsoDeleteFolderChats = false;
    const confirmLabelSpan = el('span');
    const updateConfirmLabel = () => {
      const total = fCount + cCount + (alsoDeleteFolderChats ? folderFiledItems.length : 0);
      confirmLabelSpan.textContent = useTrash ? `Move to Trash (${total})` : `Delete (${total})`;
    };
    updateConfirmLabel();

    let deleteChatsToggleEl = null;
    if (folderFiledItems.length > 0) {
      const checkBtn = el(
        'button',
        {
          className: 'rgi-checkbox rgi-checkbox-sm',
          attrs: { type: 'button', role: 'checkbox', 'aria-checked': 'false' },
        },
        [svgIcon(UI_ICONS.check, 12)]
      );

      const toggleChatsOpt = () => {
        alsoDeleteFolderChats = !alsoDeleteFolderChats;
        checkBtn.setAttribute('aria-checked', String(alsoDeleteFolderChats));
        checkBtn.classList.toggle('rgi-checked', alsoDeleteFolderChats);
        updateConfirmLabel();
      };

      deleteChatsToggleEl = el(
        'div',
        {
          className: 'rgi-modal-opt-check',
          attrs: { role: 'button', tabindex: '0' },
          events: {
            click: toggleChatsOpt,
            keydown: (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleChatsOpt();
              }
            },
          },
        },
        [
          checkBtn,
          el('span', {
            text: useTrash
              ? `Also move ${folderFiledItems.length} conversation${
                  folderFiledItems.length > 1 ? 's' : ''
                } inside these folders to Trash`
              : `Also permanently delete ${folderFiledItems.length} conversation${
                  folderFiledItems.length > 1 ? 's' : ''
                } inside these folders`,
          }),
        ]
      );
    }

    const cancelBtn = el('button', {
      className: 'rgi-btn rgi-btn-secondary',
      text: 'Cancel',
      attrs: { type: 'button' },
      events: { click: () => ctrl.closeConfirmModal() },
    });

    const confirmBtn = el(
      'button',
      {
        className: 'rgi-btn rgi-btn-danger',
        attrs: { type: 'button' },
        events: {
          click: () => {
            ctrl.closeConfirmModal();
            ctrl.startBulkDelete({
              convs: targetConvs,
              folderIds,
              folderItemsToDelete: alsoDeleteFolderChats ? folderFiledItems : [],
            });
          },
        },
      },
      [svgIcon(UI_ICONS.trash, 15), confirmLabelSpan]
    );

    const itemSummary =
      fCount > 0 && cCount > 0
        ? `${fCount} folder${fCount > 1 ? 's' : ''} & ${cCount} conversation${cCount > 1 ? 's' : ''}`
        : fCount > 0
          ? `${fCount} folder${fCount > 1 ? 's' : ''}`
          : `${cCount} conversation${cCount > 1 ? 's' : ''}`;

    let titleText;
    let descText;
    if (useTrash) {
      const policy = trashApi.getPolicy();
      titleText = `Move ${itemSummary} to Trash?`;
      descText =
        policy === 'manual'
          ? 'Items will stay in Trash until you restore or purge them manually.'
          : `Items will be kept in Trash and permanently auto-purged after ${trashApi.getPolicyLabel()}. You can restore them anytime before then.`;
    } else if (fCount > 0 && cCount > 0) {
      titleText = `Delete ${itemSummary}?`;
      descText =
        'Selected conversations will be permanently removed quietly in the background. Deleted folders return unremoved chats to Recent.';
    } else if (fCount > 0) {
      titleText = `Delete ${itemSummary}?`;
      descText =
        'By default, deleting folders only removes the folders — their conversations return safely to Recent (and any unselected subfolders move up).';
    } else {
      titleText = `Delete ${itemSummary}?`;
      descText = 'This action is permanent. Selected conversations will be removed quietly in the background.';
    }

    const { backdrop } = createModalDialog({
      titleId: 'rgi-modal-title',
      onClose: () => ctrl.closeConfirmModal(),
      children: [
        buildModalHeader({
          titleId: 'rgi-modal-title',
          title: titleText,
          icon: useTrash ? UI_ICONS.trashOutline : UI_ICONS.trash,
          badgeVariant: 'danger',
          onClose: () => ctrl.closeConfirmModal(),
        }),
        el('p', { className: 'rgi-modal-desc', text: descText }),
        el('ul', { className: 'rgi-modal-list rgi-scroll-list' }, previewItems),
        deleteChatsToggleEl,
        el('div', { className: 'rgi-modal-actions' }, [cancelBtn, confirmBtn]),
      ],
    });

    return {
      backdrop,
      focusInitial: () => cancelBtn.focus(),
    };
  }

  root.bulkDelete = Object.assign(root.bulkDelete || {}, { buildConfirmDeleteModal });
})();
```

### File: src/features/bulk-delete/controller.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { syncTheme, showToast, log } = root.dom;
  const sel = root.selectors;
  const {
    BulkDeleteRowSelection,
    BulkDeleteToolbar,
    BulkDeleteInputGuards,
    buildConfirmDeleteModal,
    executeTrashSoftDelete,
    executePermanentDelete,
    loadMoreRecentConversations,
  } = root.bulkDelete;

  class BulkDeleteFeature {
    constructor() {
      this.settings = { ...root.settings.DEFAULTS };
      this.selection = new BulkDeleteRowSelection(this);
      this.toolbar = new BulkDeleteToolbar(this);
      this.inputGuards = new BulkDeleteInputGuards(this);

      this.selectionMode = false;
      this.isDeleting = false;
      this.isPaused = false;
      this.abortRequested = false;
      this.isLoadingMore = false;

      this.modalEl = null;
      this.syncTimer = null;
      this.observer = null;
      this.resizeObserver = null;
      this.observedSidebar = null;
      this.mounted = false;

      this.progressState = { completed: 0, total: 0, succeeded: 0, failed: 0, etaMs: null };
      this._onMutations = this._onMutations.bind(this);
    }

    get selectedIds() {
      return this.selection.selectedIds;
    }

    init(initialSettings) {
      if (this.mounted) return;
      this.mounted = true;
      this.settings = { ...this.settings, ...initialSettings };

      this.inputGuards.init();

      this.observer = new MutationObserver(this._onMutations);
      if (document.body) {
        this.observer.observe(document.body, {
          childList: true,
          subtree: true,
          attributes: true,
          attributeFilter: ['class', 'data-theme'],
        });
      }

      syncTheme();
      this.syncUI();
      log('debug', 'BulkDeleteFeature initialized');
    }

    updateSettings(nextSettings) {
      const prevExcludePinned = this.settings.excludePinned;
      this.settings = { ...this.settings, ...nextSettings };
      if (!prevExcludePinned && this.settings.excludePinned) {
        this.selection.prunePinned();
      }
      this.syncUI();
    }

    getStateSnapshot() {
      const eligible = this.getEligibleConversations();
      return {
        selectionMode: this.selectionMode,
        isDeleting: this.isDeleting,
        selectedCount: eligible.filter((c) => this.selectedIds.has(c.id)).length,
        eligibleCount: eligible.length,
        diagnostics: sel.getDiagnostics(),
      };
    }

    _onMutations(mutations) {
      if (root.isBulkOperationActive) return;
      let relevant = false;
      for (const m of mutations) {
        if (sel.isOwnedByExtension(m.target)) continue;
        if (m.type === 'attributes') {
          if (m.target === document.body || m.target === document.documentElement) {
            relevant = true;
            break;
          }
          continue;
        }
        if (
          m.target instanceof Element &&
          m.target !== document.body &&
          m.target.closest('main, chat-window, model-response, user-query, message-content')
        ) {
          continue;
        }
        if (m.type === 'childList') {
          const touched = [...m.addedNodes, ...m.removedNodes];
          if (touched.length > 0 && touched.every((n) => n instanceof Element && sel.isOwnedByExtension(n))) {
            continue;
          }
        }
        relevant = true;
        break;
      }
      if (relevant) this.scheduleSync();
    }

    scheduleSync() {
      if (this.syncTimer !== null) return;
      this.syncTimer = setTimeout(() => {
        this.syncTimer = null;
        syncTheme();
        this.syncUI();
      }, 120);
    }

    getAllConversations() { return sel.getConversations({ excludePinned: false }); }
    getEligibleConversations() { return sel.getConversations({ excludePinned: this.settings.excludePinned }); }
    renderToolbarContent() { this.toolbar.render(); }
    selectAll() { this.selection.selectAll(); }
    selectNone() { this.selection.selectNone(); }
    invertSelection() { this.selection.invertSelection(); }
    toggleConversation(convId, shiftKey = false) { this.selection.toggleConversation(convId, shiftKey); }

    toggleSelectionMode(forceState) {
      if (this.isDeleting) {
        showToast('Deletion in progress — click "Stop" first.', 'info');
        return this.selectionMode;
      }
      const next = typeof forceState === 'boolean' ? forceState : !this.selectionMode;
      if (next === this.selectionMode) return this.selectionMode;

      this.selectionMode = next;
      if (!next) {
        this.closeConfirmModal();
        this.selection.reset();
        this.toolbar.removeToolbar();
        root.features?.folders?.clearFolderSelection?.();
      }

      document.documentElement.classList.toggle('rgi-selection-active', this.selectionMode);
      this.syncUI();
      root.features?.folders?.syncUI?.();

      if (this.selectionMode) {
        const eligible = this.getEligibleConversations();
        const folderCount = root.features?.folders?.isEnabled()
          ? root.features.folders.getFolders().length
          : 0;
        if (eligible.length === 0 && folderCount === 0) {
          showToast(
            'No conversations or folders detected. Open the Gemini sidebar if it is collapsed.',
            'info'
          );
        }
      }

      return this.selectionMode;
    }

    syncUI() {
      if (!sel.isGeminiAppPage()) return;
      const sidebar = sel.findSidebarRoot();
      if (!sidebar) return;

      if (typeof ResizeObserver !== 'undefined' && this.observedSidebar !== sidebar) {
        if (this.resizeObserver) this.resizeObserver.disconnect();
        this.observedSidebar = sidebar;
        this.resizeObserver = new ResizeObserver(() => this.scheduleSync());
        this.resizeObserver.observe(sidebar);
      }

      const sidebarWidth = sidebar.getBoundingClientRect().width;
      if (sidebarWidth > 0 && sidebarWidth < 150) {
        this.toolbar.removeSidebarTrigger();
        this.toolbar.removeToolbar();
        return;
      }

      sel.preserveSidebarScroll(sidebar, () => {
        this.toolbar.ensureSidebarTrigger(sidebar);

        if (this.selectionMode) {
          this.toolbar.ensureToolbar(sidebar);
          this.selection.syncCheckboxes(sidebar);
          this.toolbar.render();
        } else {
          this.toolbar.removeToolbar();
          this.selection.cleanupRowDecorations();
        }
      });
    }

    loadMoreRecent() {
      return loadMoreRecentConversations(this);
    }

    openConfirmModal() {
      if (this.isDeleting) return;
      const foldersApi = root.features?.folders;
      const targetConvs = this.getEligibleConversations().filter((c) => this.selectedIds.has(c.id));
      const targetFolders = foldersApi?.isEnabled() ? foldersApi.getSelectedFolders() : [];
      if (targetConvs.length === 0 && targetFolders.length === 0) return;

      this.closeConfirmModal();
      const { backdrop, focusInitial } = buildConfirmDeleteModal(this, { targetConvs, targetFolders });
      this.modalEl = backdrop;
      document.body.appendChild(backdrop);
      focusInitial();
    }

    closeConfirmModal() {
      if (this.modalEl && this.modalEl.isConnected) this.modalEl.remove();
      this.modalEl = null;
    }

    async startBulkDelete({ convs = [], folderIds = [], folderItemsToDelete = [] }) {
      if (this.isDeleting) return;
      if (root.features?.trash?.isEnabled()) {
        await executeTrashSoftDelete(this, { convs, folderIds, folderItemsToDelete });
      } else {
        await executePermanentDelete(this, { convs, folderIds, folderItemsToDelete });
      }
    }
  }

  root.features = root.features || {};
  root.features.bulkDelete = new BulkDeleteFeature();
})();
```

### File: src/features/bulk-delete/executor.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { showToast, log } = root.dom;
  const sel = root.selectors;
  const deleter = root.deleter;

  // Instant reversible soft-delete into Trash (used when enableTrash is ON)
  async function executeTrashSoftDelete(ctrl, { convs, folderIds, folderItemsToDelete }) {
    const foldersApi = root.features?.folders;
    const trashApi = root.features?.trash;

    // Capture original folder links BEFORE folders are removed (for hideFolderedFromRecent=false)
    const convOriginMap = new Map();
    for (const c of convs) {
      const info = foldersApi?.getFolderInfoForConversation?.(c.id);
      if (info) convOriginMap.set(c.id, info);
    }

    let folderRes = { deletedFolders: 0, returnedChats: 0, promotedSubs: 0, deletedSnapshots: [] };
    if (folderIds.length > 0 && foldersApi) {
      folderRes = await foldersApi.bulkDeleteFolders(folderIds);
    }

    const convPayload = [];
    const seen = new Set();
    for (const c of convs) {
      if (seen.has(c.id)) continue;
      seen.add(c.id);
      const origin = convOriginMap.get(c.id);
      convPayload.push({
        id: c.id,
        rawId: c.rawId,
        title: c.title,
        url: c.url,
        originalFolderId: origin ? origin.folderId : null,
        originalFolderName: origin ? origin.folderName : null,
      });
    }
    for (const item of folderItemsToDelete) {
      if (seen.has(item.id)) continue;
      seen.add(item.id);
      convPayload.push({
        key: item.key,
        id: item.id,
        rawId: item.rawId,
        title: item.title,
        url: item.url,
        originalFolderId: item.originalFolderId || item.folderId || null,
        originalFolderName: item.originalFolderName || null,
      });
    }

    if (convPayload.length > 0) {
      await foldersApi?.onConversationsDeleted?.(convPayload.map((c) => c.id));
    }

    const res = await trashApi.moveToTrash({
      folders: folderRes.deletedSnapshots,
      conversations: convPayload,
    });

    for (const c of convPayload) ctrl.selectedIds.delete(c.id);
    ctrl.toggleSelectionMode(false);

    const parts = [];
    if (res.addedFolders > 0) parts.push(`${res.addedFolders} folder${res.addedFolders > 1 ? 's' : ''}`);
    if (res.addedConvs > 0) parts.push(`${res.addedConvs} conversation${res.addedConvs > 1 ? 's' : ''}`);
    if (parts.length > 0) {
      const policy = trashApi.getPolicy();
      const policyNote =
        policy === 'manual' ? 'manual purge' : `auto-purge: ${trashApi.getPolicyLabel()}`;
      showToast(`Moved ${parts.join(' and ')} to Trash (${policyNote}).`, 'success');
    }
  }

  // Direct permanent stealth deletion (used when enableTrash is OFF)
  async function executePermanentDelete(ctrl, { convs, folderIds, folderItemsToDelete }) {
    const foldersApi = root.features?.folders;
    let folderRes = { deletedFolders: 0, returnedChats: 0, promotedSubs: 0, deletedSnapshots: [] };
    if (folderIds.length > 0 && foldersApi) {
      folderRes = await foldersApi.bulkDeleteFolders(folderIds);
    }

    const queueById = new Map();
    for (const c of convs) queueById.set(c.id, c);

    let unloadedFromFolders = 0;
    for (const item of folderItemsToDelete) {
      const live = sel.findConversationById(item.id, { includeHiddenByFolders: true });
      if (live) {
        queueById.set(live.id, live);
      } else {
        unloadedFromFolders += 1;
      }
    }

    const targets = Array.from(queueById.values());
    if (targets.length === 0) {
      if (folderRes.deletedFolders > 0) {
        const extras = [];
        if (folderRes.returnedChats > 0 && folderItemsToDelete.length === 0) {
          extras.push(`${folderRes.returnedChats} chat${folderRes.returnedChats > 1 ? 's' : ''} returned to Recent`);
        }
        if (unloadedFromFolders > 0) {
          extras.push(`${unloadedFromFolders} older chat${unloadedFromFolders > 1 ? 's' : ''} not loaded in sidebar`);
        }
        showToast(
          `Deleted ${folderRes.deletedFolders} folder${folderRes.deletedFolders > 1 ? 's' : ''}${
            extras.length > 0 ? ` (${extras.join(', ')})` : ''
          }.`,
          'success'
        );
        if (ctrl.selectedIds.size === 0 && (foldersApi?.getSelectedFolderIds().length || 0) === 0) {
          ctrl.toggleSelectionMode(false);
        }
      }
      return;
    }

    ctrl.isDeleting = true;
    ctrl.isPaused = false;
    ctrl.abortRequested = false;
    ctrl.selection.pendingDeleteIds = new Set(targets.map((t) => t.id));
    ctrl.progressState = { completed: 0, total: targets.length, succeeded: 0, failed: 0, etaMs: null };
    ctrl.syncUI();

    let summary;
    try {
      summary = await deleter.deleteConversations(targets, {
        delayMs: ctrl.settings.deleteDelayMs,
        shouldAbort: () => ctrl.abortRequested,
        isPaused: () => ctrl.isPaused,
        onProgress: (info) => {
          ctrl.progressState = {
            completed: info.index,
            total: info.total,
            succeeded: info.succeeded,
            failed: info.failed,
            etaMs: info.etaMs ?? null,
          };
          if (info.status === 'deleted' && info.current) {
            ctrl.selectedIds.delete(info.current.id);
            ctrl.selection.pendingDeleteIds.delete(info.current.id);
          }
          ctrl.toolbar.updateProgressUI();
        },
      });
    } finally {
      ctrl.selection.pendingDeleteIds.clear();
      ctrl.isDeleting = false;
      ctrl.isPaused = false;
      ctrl.abortRequested = false;
      document.querySelectorAll('.rgi-row-pending-delete').forEach((node) => {
        node.classList.remove('rgi-row-pending-delete');
      });
    }

    for (const deletedId of summary.deletedIds) ctrl.selectedIds.delete(deletedId);
    if (summary.deletedIds.length > 0) {
      foldersApi?.onConversationsDeleted?.(summary.deletedIds);
    }

    ctrl.syncUI();

    if (summary.errors.length > 0) log('warn', 'Bulk delete errors:', summary.errors);

    const folderPrefix =
      folderRes.deletedFolders > 0
        ? `${folderRes.deletedFolders} folder${folderRes.deletedFolders > 1 ? 's' : ''} and `
        : '';

    if (summary.cancelled) {
      showToast(
        `Deletion stopped: ${folderPrefix}${summary.succeeded} conversation${
          summary.succeeded > 1 ? 's' : ''
        } deleted${summary.failed > 0 ? `, ${summary.failed} failed` : ''}.`,
        'info'
      );
    } else if (summary.failed === 0 && unloadedFromFolders === 0) {
      showToast(
        `Deleted ${folderPrefix}${summary.succeeded} conversation${summary.succeeded > 1 ? 's' : ''}.`,
        'success'
      );
      if (ctrl.selectedIds.size === 0 && (foldersApi?.getSelectedFolderIds().length || 0) === 0) {
        ctrl.toggleSelectionMode(false);
      }
    } else {
      const noteParts = [];
      if (summary.failed > 0) {
        const firstReason = summary.errors[0]?.reason || '';
        noteParts.push(`${summary.failed} failed${firstReason ? `: ${firstReason}` : ''}`);
      }
      if (unloadedFromFolders > 0) {
        noteParts.push(`${unloadedFromFolders} older chat${unloadedFromFolders > 1 ? 's' : ''} not loaded`);
      }
      showToast(
        `Deleted ${folderPrefix}${summary.succeeded} conversation${
          summary.succeeded > 1 ? 's' : ''
        } (${noteParts.join('; ')}).`,
        summary.failed > 0 ? 'error' : 'info',
        6500
      );
    }
  }

  root.bulkDelete = Object.assign(root.bulkDelete || {}, {
    executeTrashSoftDelete,
    executePermanentDelete,
  });
})();
```

### File: src/features/bulk-delete/input-guards.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const sel = root.selectors;

  class BulkDeleteInputGuards {
    constructor(controller) {
      this.ctrl = controller;
      this._onClick = this._onClick.bind(this);
      this._onMouseDown = this._onMouseDown.bind(this);
      this._onDragStart = this._onDragStart.bind(this);
      this._onKeyDown = this._onKeyDown.bind(this);
    }

    init() {
      document.addEventListener('click', this._onClick, true);
      document.addEventListener('mousedown', this._onMouseDown, true);
      document.addEventListener('dragstart', this._onDragStart, true);
      document.addEventListener('keydown', this._onKeyDown, true);
    }

    _onMouseDown(event) {
      const ctrl = this.ctrl;
      if (!event.isTrusted || !ctrl.selectionMode || ctrl.isDeleting || event.button !== 0) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (
        target.closest(
          '.rgi-toolbar, .rgi-trigger-btn, .rgi-modal-backdrop, .rgi-toast, .rgi-folders-section, .rgi-trash-section, .rgi-pending-pill'
        )
      ) {
        return;
      }
      if (target.closest('.rgi-row-selectable[data-rgi-conv-id]')) {
        event.preventDefault();
      }
    }

    _onDragStart(event) {
      const ctrl = this.ctrl;
      if (!event.isTrusted || !ctrl.selectionMode || ctrl.isDeleting) return;
      const target = event.target;
      if (target instanceof Element && target.closest('.rgi-row-selectable[data-rgi-conv-id]')) {
        event.preventDefault();
      }
    }

    _onClick(event) {
      const ctrl = this.ctrl;
      if (!ctrl.selectionMode) return;
      if (ctrl.isDeleting && !event.isTrusted) return;
      if (!event.isTrusted) return;

      const target = event.target;
      if (!(target instanceof Element)) return;
      if (target.closest('.rgi-toolbar, .rgi-trigger-btn, .rgi-modal-backdrop, .rgi-toast')) return;

      const row = target.closest('.rgi-row-selectable[data-rgi-conv-id]');
      if (!row) return;

      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();

      if (!ctrl.isDeleting && row.dataset.rgiConvId) {
        ctrl.toggleConversation(row.dataset.rgiConvId, Boolean(event.shiftKey));
      }
    }

    _onKeyDown(event) {
      const ctrl = this.ctrl;
      if (!event.isTrusted) return;
      if (event.key === 'Escape') {
        if (ctrl.modalEl && ctrl.modalEl.isConnected) {
          event.preventDefault();
          ctrl.closeConfirmModal();
          return;
        }
        if (ctrl.selectionMode && !ctrl.isDeleting) {
          event.preventDefault();
          ctrl.toggleSelectionMode(false);
          return;
        }
      }

      if (event.altKey && event.shiftKey && !event.ctrlKey && !event.metaKey && event.key.toLowerCase() === 's') {
        const active = document.activeElement;
        const isTyping =
          active &&
          (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.isContentEditable);
        if (!isTyping && sel.isGeminiAppPage()) {
          event.preventDefault();
          ctrl.toggleSelectionMode();
        }
      }
    }
  }

  root.bulkDelete = Object.assign(root.bulkDelete || {}, { BulkDeleteInputGuards });
})();
```

### File: src/features/bulk-delete/load-more.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { sleep, waitFor, showToast } = root.dom;
  const sel = root.selectors;

  async function loadMoreRecentConversations(ctrl) {
    if (ctrl.isLoadingMore || ctrl.isDeleting) return;
    const sidebar = sel.findSidebarRoot();
    if (!sidebar) return;

    ctrl.isLoadingMore = true;
    ctrl.toolbar.render();

    const beforeCount = ctrl.getAllConversations().length;
    try {
      const loadBtn = sel.findLoadMoreButton(sidebar);
      if (loadBtn) loadBtn.click();

      const scroller = sel.findScrollableHistoryContainer(sidebar);
      if (scroller) {
        scroller.scrollTop = scroller.scrollHeight;
        scroller.dispatchEvent(new Event('scroll', { bubbles: true }));
      }

      const loaded = await waitFor(() => ctrl.getAllConversations().length > beforeCount, {
        timeoutMs: 2500,
        intervalMs: 120,
      });

      await sleep(150);
      const added = Math.max(0, ctrl.getAllConversations().length - beforeCount);
      if (loaded && added > 0) {
        showToast(`Loaded ${added} more conversation${added > 1 ? 's' : ''}.`, 'success');
      } else {
        showToast('No additional conversations loaded (end of list or already all visible).', 'info');
      }
    } finally {
      ctrl.isLoadingMore = false;
      ctrl.syncUI();
    }
  }

  root.bulkDelete = Object.assign(root.bulkDelete || {}, { loadMoreRecentConversations });
})();
```

### File: src/features/bulk-delete/row-selection.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon } = root.dom;
  const UI_ICONS = root.icons.UI;
  const sel = root.selectors;

  // Manages conversation selection state, sidebar row checkboxes & Shift+Click range selection
  class BulkDeleteRowSelection {
    constructor(controller) {
      this.ctrl = controller;
      this.selectedIds = new Set();
      this.pendingDeleteIds = new Set();
      this.lastAnchorId = null;
      this.lastAnchorChecked = true;
      this.hasDecorations = false;
    }

    reset() {
      this.selectedIds.clear();
      this.pendingDeleteIds.clear();
      this.lastAnchorId = null;
      this.cleanupRowDecorations();
    }

    prunePinned() {
      for (const conv of sel.getConversations({ excludePinned: false })) {
        if (conv.isPinned) this.selectedIds.delete(conv.id);
      }
    }

    syncCheckboxes(sidebar) {
      this.hasDecorations = true;
      const ctrl = this.ctrl;
      const all = sel.getConversations({ excludePinned: false, sidebarRoot: sidebar });
      const eligibleIds = new Set();

      for (const conv of all) {
        const { rowEl, id, isPinned } = conv;
        if (ctrl.settings.excludePinned && isPinned) {
          rowEl.classList.remove('rgi-row-selectable', 'rgi-row-selected', 'rgi-row-pending-delete');
          rowEl.classList.add('rgi-row-pinned-excluded');
          delete rowEl.dataset.rgiConvId;
          const existingWrap = rowEl.querySelector(':scope > .rgi-row-check-wrap, .rgi-row-check-wrap');
          if (existingWrap && sel.isOwnedByExtension(existingWrap)) existingWrap.remove();
          continue;
        }

        eligibleIds.add(id);
        rowEl.classList.remove('rgi-row-pinned-excluded');
        rowEl.classList.add('rgi-row-selectable');
        rowEl.dataset.rgiConvId = id;

        const isChecked = this.selectedIds.has(id);
        rowEl.classList.toggle('rgi-row-selected', isChecked);
        rowEl.classList.toggle('rgi-row-pending-delete', ctrl.isDeleting && this.pendingDeleteIds.has(id));

        let wrap = rowEl.querySelector('.rgi-row-check-wrap[data-rgi-owned="true"]');
        let checkBtn = wrap ? wrap.querySelector('button.rgi-checkbox') : null;

        if (!wrap || !checkBtn) {
          if (wrap) wrap.remove();
          checkBtn = el(
            'button',
            {
              className: 'rgi-checkbox',
              attrs: {
                type: 'button',
                role: 'checkbox',
                'aria-checked': String(isChecked),
                'aria-label': `Select "${conv.title}"`,
                tabindex: '0',
              },
              dataset: { rgiOwned: 'true', rgiConvId: id },
            },
            [svgIcon(UI_ICONS.check, 13)]
          );
          wrap = el(
            'div',
            {
              className: 'rgi-row-check-wrap',
              attrs: { title: 'Click to select (Shift+Click for range)' },
              dataset: { rgiOwned: 'true' },
            },
            [checkBtn]
          );
          rowEl.insertBefore(wrap, rowEl.firstChild);
        }

        checkBtn.dataset.rgiConvId = id;
        checkBtn.setAttribute('aria-checked', String(isChecked));
        checkBtn.classList.toggle('rgi-checked', isChecked);
        checkBtn.disabled = ctrl.isDeleting;
      }

      if (!ctrl.isDeleting) {
        for (const id of Array.from(this.selectedIds)) {
          if (!eligibleIds.has(id)) this.selectedIds.delete(id);
        }
      }
    }

    cleanupRowDecorations() {
      if (!this.hasDecorations) return;
      this.hasDecorations = false;
      document.querySelectorAll('.rgi-row-check-wrap[data-rgi-owned="true"]').forEach((node) => node.remove());
      document
        .querySelectorAll(
          '.rgi-row-selectable, .rgi-row-selected, .rgi-row-pinned-excluded, .rgi-force-actions, .rgi-row-pending-delete'
        )
        .forEach((node) => {
          node.classList.remove(
            'rgi-row-selectable',
            'rgi-row-selected',
            'rgi-row-pinned-excluded',
            'rgi-force-actions',
            'rgi-row-pending-delete'
          );
          delete node.dataset.rgiConvId;
        });
    }

    selectAll() {
      for (const conv of this.ctrl.getEligibleConversations()) this.selectedIds.add(conv.id);
      this.ctrl.syncUI();
    }

    selectNone() {
      this.selectedIds.clear();
      this.lastAnchorId = null;
      this.ctrl.syncUI();
    }

    invertSelection() {
      for (const conv of this.ctrl.getEligibleConversations()) {
        if (this.selectedIds.has(conv.id)) {
          this.selectedIds.delete(conv.id);
        } else {
          this.selectedIds.add(conv.id);
        }
      }
      this.lastAnchorId = null;
      this.ctrl.syncUI();
    }

    toggleConversation(convId, shiftKey = false) {
      const eligible = this.ctrl.getEligibleConversations();
      const targetIndex = eligible.findIndex((c) => c.id === convId);
      if (targetIndex === -1) return;

      if (shiftKey && this.lastAnchorId) {
        const anchorIndex = eligible.findIndex((c) => c.id === this.lastAnchorId);
        if (anchorIndex !== -1) {
          const start = Math.min(anchorIndex, targetIndex);
          const end = Math.max(anchorIndex, targetIndex);
          for (let i = start; i <= end; i += 1) {
            if (this.lastAnchorChecked) {
              this.selectedIds.add(eligible[i].id);
            } else {
              this.selectedIds.delete(eligible[i].id);
            }
          }
          this.lastAnchorId = convId;
          this.ctrl.syncUI();
          return;
        }
      }

      const willCheck = !this.selectedIds.has(convId);
      if (willCheck) {
        this.selectedIds.add(convId);
      } else {
        this.selectedIds.delete(convId);
      }
      this.lastAnchorId = convId;
      this.lastAnchorChecked = willCheck;
      this.ctrl.syncUI();
    }
  }

  root.bulkDelete = Object.assign(root.bulkDelete || {}, { BulkDeleteRowSelection });
})();
```

### File: src/features/bulk-delete/sidebar-trigger.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon } = root.dom;
  const UI_ICONS = root.icons.UI;
  const sel = root.selectors;

  class BulkDeleteSidebarTrigger {
    constructor(controller) {
      this.ctrl = controller;
      this.triggerWrap = null;
      this.triggerBtn = null;
    }

    ensure(sidebar) {
      const ctrl = this.ctrl;
      if (!ctrl.settings.showSidebarTrigger || ctrl.selectionMode) {
        this.remove();
        return;
      }

      const recentHeader = sel.findRecentHeader(sidebar);
      const listContainer = sel.findConversationsListContainer(sidebar);
      if (!recentHeader && !listContainer) return;

      if (!this.triggerBtn) {
        this.triggerBtn = el(
          'button',
          {
            className: 'rgi-trigger-btn',
            attrs: {
              type: 'button',
              title: 'Groupir — Multi-select Recent conversations (Alt+Shift+S)',
              'aria-pressed': 'false',
            },
            dataset: { rgiOwned: 'true' },
            events: {
              click: (e) => {
                e.preventDefault();
                e.stopPropagation();
                ctrl.toggleSelectionMode();
              },
            },
          },
          [
            svgIcon(UI_ICONS.checklist, 15),
            el('span', { className: 'rgi-trigger-label', text: 'Select' }),
          ]
        );
      }

      this.triggerBtn.setAttribute('aria-pressed', String(ctrl.selectionMode));
      this.triggerBtn.classList.toggle('rgi-active', ctrl.selectionMode);
      this.triggerBtn.disabled = ctrl.isDeleting;

      if (this.triggerBtn.isConnected && sidebar.contains(this.triggerBtn)) return;

      if (recentHeader && recentHeader.parentElement) {
        const headerParent = recentHeader.parentElement;
        const parentHasConvs = Boolean(
          headerParent.querySelector('[data-test-id="conversation"], .conversation-items-container')
        );
        const nonOwnedChildren = Array.from(headerParent.children).filter(
          (child) => !sel.isOwnedByExtension(child)
        );

        if (!parentHasConvs && nonOwnedChildren.length <= 2) {
          headerParent.classList.add('rgi-recent-header-row');
          headerParent.appendChild(this.triggerBtn);
          return;
        }

        this.triggerWrap = el('div', { className: 'rgi-trigger-bar', dataset: { rgiOwned: 'true' } }, [
          this.triggerBtn,
        ]);
        recentHeader.insertAdjacentElement('afterend', this.triggerWrap);
        return;
      }

      if (listContainer) {
        this.triggerWrap = el('div', { className: 'rgi-trigger-bar', dataset: { rgiOwned: 'true' } }, [
          this.triggerBtn,
        ]);
        listContainer.insertBefore(this.triggerWrap, listContainer.firstChild);
      }
    }

    remove() {
      if (this.triggerWrap && this.triggerWrap.isConnected) {
        this.triggerWrap.remove();
      }
      if (this.triggerBtn && this.triggerBtn.isConnected) {
        const parent = this.triggerBtn.parentElement;
        this.triggerBtn.remove();
        if (parent) parent.classList.remove('rgi-recent-header-row');
      }
    }
  }

  root.bulkDelete = Object.assign(root.bulkDelete || {}, { BulkDeleteSidebarTrigger });
})();
```

### File: src/features/bulk-delete/toolbar-controls.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon } = root.dom;
  const UI_ICONS = root.icons.UI;

  function renderSelectionToolbarControls(toolbarEl, ctrl) {
    const all = ctrl.getAllConversations();
    const eligible = ctrl.settings.excludePinned ? all.filter((c) => !c.isPinned) : all;
    const pinnedSkipped = ctrl.settings.excludePinned ? all.length - eligible.length : 0;
    const selectedCount = eligible.filter((c) => ctrl.selectedIds.has(c.id)).length;
    const foldersApi = root.features?.folders;
    const foldersEnabled = Boolean(foldersApi?.isEnabled());
    const selectedFolderCount = foldersEnabled ? foldersApi.getSelectedFolderIds().length : 0;
    const renderSig = `${selectedCount}|${eligible.length}|${pinnedSkipped}|${foldersEnabled ? 1 : 0}|${selectedFolderCount}|${ctrl.isLoadingMore ? 1 : 0}`;
    if (toolbarEl.dataset.rgiRenderSig === renderSig && toolbarEl.childElementCount > 0) {
      return;
    }

    const allSelected = eligible.length > 0 && selectedCount === eligible.length;
    const someSelected = selectedCount > 0 && !allSelected;

    const masterGlyph = allSelected
      ? svgIcon(UI_ICONS.check, 12)
      : someSelected
        ? svgIcon(UI_ICONS.minus, 12)
        : null;

    const masterBox = el(
      'span',
      {
        className: `rgi-checkbox rgi-checkbox-sm${
          allSelected ? ' rgi-checked' : someSelected ? ' rgi-mixed' : ''
        }`,
        attrs: { 'aria-hidden': 'true' },
      },
      masterGlyph ? [masterGlyph] : []
    );

    const selectAllBtn = el(
      'button',
      {
        className: 'rgi-master-toggle',
        attrs: {
          type: 'button',
          role: 'checkbox',
          'aria-checked': allSelected ? 'true' : someSelected ? 'mixed' : 'false',
          'aria-label': allSelected ? 'Deselect all' : 'Select all',
          title: allSelected ? 'Deselect all' : 'Select all loaded Recent conversations',
          disabled: eligible.length === 0,
        },
        events: { click: () => (allSelected ? ctrl.selectNone() : ctrl.selectAll()) },
      },
      [masterBox, el('span', { text: allSelected ? 'None' : 'All' })]
    );

    const topRow = el('div', { className: 'rgi-tb-top' }, [
      selectAllBtn,
      el('div', { className: 'rgi-tb-top-right' }, [
        el('span', {
          className: 'rgi-count-pill',
          text: `${selectedCount}/${eligible.length}`,
          attrs: { title: `${selectedCount} selected out of ${eligible.length}` },
        }),
        el(
          'button',
          {
            className: 'rgi-icon-btn',
            attrs: {
              type: 'button',
              title: 'Invert selection',
              'aria-label': 'Invert selection',
              disabled: eligible.length === 0,
            },
            events: { click: () => ctrl.invertSelection() },
          },
          [svgIcon(UI_ICONS.swap, 15)]
        ),
        el(
          'button',
          {
            className: `rgi-icon-btn${ctrl.isLoadingMore ? ' rgi-spinning' : ''}`,
            attrs: {
              type: 'button',
              title: 'Load more recent conversations',
              'aria-label': 'Load more recent conversations',
              disabled: ctrl.isLoadingMore,
            },
            events: { click: () => ctrl.loadMoreRecent() },
          },
          [svgIcon(UI_ICONS.loadMore, 15)]
        ),
        el(
          'button',
          {
            className: 'rgi-icon-btn',
            attrs: {
              type: 'button',
              title: 'Exit selection mode (Esc)',
              'aria-label': 'Exit selection mode',
            },
            events: { click: () => ctrl.toggleSelectionMode(false) },
          },
          [svgIcon(UI_ICONS.close, 15)]
        ),
      ]),
    ]);

    const totalSelectedCount = selectedCount + selectedFolderCount;

    const deleteBtn = el(
      'button',
      {
        className: 'rgi-btn rgi-btn-danger',
        attrs: { type: 'button', disabled: totalSelectedCount === 0 },
        events: { click: () => ctrl.openConfirmModal() },
      },
      [
        svgIcon(UI_ICONS.trash, 15),
        el('span', {
          text:
            totalSelectedCount === 0
              ? foldersEnabled
                ? 'Delete'
                : 'Delete selected'
              : `Delete (${totalSelectedCount})`,
        }),
      ]
    );

    let actionsBlock = deleteBtn;
    if (foldersEnabled) {
      const moveBtn = el(
        'button',
        {
          className: 'rgi-btn rgi-btn-secondary rgi-btn-move',
          attrs: {
            type: 'button',
            disabled: selectedCount === 0,
            title: 'Move selected conversations to a folder',
          },
          events: {
            click: () => {
              const chosen = ctrl.getEligibleConversations().filter((c) => ctrl.selectedIds.has(c.id));
              if (chosen.length === 0) return;
              foldersApi.openMoveModal(chosen, () => ctrl.toggleSelectionMode(false));
            },
          },
        },
        [svgIcon(UI_ICONS.folderMove, 15), el('span', { text: 'Move' })]
      );
      actionsBlock = el('div', { className: 'rgi-tb-actions-row' }, [moveBtn, deleteBtn]);
    }

    const hintParts = [];
    if (selectedFolderCount > 0) {
      hintParts.push(`${selectedFolderCount} folder${selectedFolderCount > 1 ? 's' : ''} selected`);
    }
    if (pinnedSkipped > 0) hintParts.push(`${pinnedSkipped} pinned excluded`);
    hintParts.push('Shift+Click: range');

    const frag = document.createDocumentFragment();
    frag.appendChild(topRow);
    frag.appendChild(actionsBlock);
    frag.appendChild(el('div', { className: 'rgi-tb-meta', text: hintParts.join(' · ') }));
    toolbarEl.replaceChildren(frag);
    toolbarEl.dataset.rgiRenderSig = renderSig;
  }

  root.bulkDelete = Object.assign(root.bulkDelete || {}, { renderSelectionToolbarControls });
})();
```

### File: src/features/bulk-delete/toolbar-progress.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon } = root.dom;
  const UI_ICONS = root.icons.UI;

  function formatEta(etaMs) {
    if (etaMs === null || etaMs === undefined || etaMs <= 0) return '';
    const secs = Math.max(1, Math.ceil(etaMs / 1000));
    if (secs < 60) return ` · ~${secs}s`;
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return ` · ~${mins}m${rem > 0 ? `${rem}s` : ''}`;
  }

  class BulkDeleteProgressView {
    constructor(controller) {
      this.ctrl = controller;
      this.refs = null;
    }

    reset() {
      this.refs = null;
    }

    isMounted() {
      return Boolean(this.refs && this.refs.wrap.isConnected);
    }

    mountInto(containerEl) {
      const ctrl = this.ctrl;
      const labelEl = el('span', { className: 'rgi-tb-progress-label' });
      const statsEl = el('span', { className: 'rgi-tb-progress-stats' });
      const fillEl = el('div', { className: 'rgi-progress-fill' });
      const pauseIconWrap = el('span', { className: 'rgi-svg-icon' });
      const pauseLabel = el('span');
      const stopLabel = el('span');

      const pauseBtn = el(
        'button',
        {
          className: 'rgi-btn rgi-btn-secondary',
          attrs: { type: 'button' },
          events: {
            click: () => {
              ctrl.isPaused = !ctrl.isPaused;
              this.update();
            },
          },
        },
        [pauseIconWrap, pauseLabel]
      );

      const stopBtn = el(
        'button',
        {
          className: 'rgi-btn rgi-btn-stop',
          attrs: { type: 'button' },
          events: {
            click: () => {
              ctrl.abortRequested = true;
              ctrl.isPaused = false;
              this.update();
            },
          },
        },
        [svgIcon(UI_ICONS.stop, 14), stopLabel]
      );

      const wrap = el('div', { className: 'rgi-tb-progress-wrap' }, [
        el('div', { className: 'rgi-tb-progress-head' }, [labelEl, statsEl]),
        el('div', { className: 'rgi-progress-track' }, [fillEl]),
        el('div', { className: 'rgi-tb-actions-row' }, [pauseBtn, stopBtn]),
      ]);

      this.refs = {
        wrap,
        labelEl,
        statsEl,
        fillEl,
        pauseBtn,
        pauseIconWrap,
        pauseLabel,
        stopBtn,
        stopLabel,
      };
      containerEl.appendChild(wrap);
      this.update();
    }

    update() {
      const ctrl = this.ctrl;
      if (!this.refs || !ctrl.isDeleting) return;

      const { completed, total, failed, etaMs } = ctrl.progressState;
      const pct = total > 0 ? Math.min(100, Math.round((completed / total) * 100)) : 0;
      const r = this.refs;

      r.labelEl.textContent = ctrl.abortRequested
        ? 'Stopping…'
        : ctrl.isPaused
          ? 'Paused'
          : 'Deleting conversations…';
      const eta = ctrl.isPaused || ctrl.abortRequested ? '' : formatEta(etaMs);
      r.statsEl.textContent =
        failed > 0 ? `${completed}/${total} (${failed} err)${eta}` : `${completed}/${total}${eta}`;
      r.fillEl.style.width = `${pct}%`;

      r.pauseBtn.disabled = ctrl.abortRequested;
      r.pauseLabel.textContent = ctrl.isPaused ? 'Resume' : 'Pause';
      r.pauseIconWrap.textContent = '';
      r.pauseIconWrap.appendChild(svgIcon(ctrl.isPaused ? UI_ICONS.play : UI_ICONS.pause, 14));

      r.stopBtn.disabled = ctrl.abortRequested;
      r.stopLabel.textContent = ctrl.abortRequested ? 'Stopping…' : 'Stop';
    }
  }

  root.bulkDelete = Object.assign(root.bulkDelete || {}, { BulkDeleteProgressView });
})();
```

### File: src/features/bulk-delete/toolbar.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el } = root.dom;
  const sel = root.selectors;
  const { BulkDeleteSidebarTrigger, BulkDeleteProgressView, renderSelectionToolbarControls } =
    root.bulkDelete;

  class BulkDeleteToolbar {
    constructor(controller) {
      this.ctrl = controller;
      this.sidebarTrigger = new BulkDeleteSidebarTrigger(controller);
      this.progressView = new BulkDeleteProgressView(controller);
      this.toolbarEl = null;
    }

    ensureSidebarTrigger(sidebar) {
      this.sidebarTrigger.ensure(sidebar);
    }

    removeSidebarTrigger() {
      this.sidebarTrigger.remove();
    }

    ensureToolbar(sidebar) {
      if (!this.toolbarEl) {
        this.toolbarEl = el('div', {
          className: 'rgi-toolbar',
          attrs: { role: 'region', 'aria-label': 'Bulk select folders and conversations' },
          dataset: { rgiOwned: 'true' },
        });
      }

      const topAnchor =
        sidebar.querySelector('.rgi-folders-section[data-rgi-owned="true"]') ||
        sidebar.querySelector('.rgi-trash-section[data-rgi-owned="true"]');
      if (topAnchor && topAnchor.parentElement) {
        const alreadyAbove =
          this.toolbarEl.isConnected &&
          this.toolbarEl.parentElement === topAnchor.parentElement &&
          this.toolbarEl.nextElementSibling === topAnchor;
        if (!alreadyAbove) {
          topAnchor.parentElement.insertBefore(this.toolbarEl, topAnchor);
        }
        return;
      }

      if (this.toolbarEl.isConnected && sidebar.contains(this.toolbarEl)) return;

      const listContainer = sel.findConversationsListContainer(sidebar);
      if (listContainer) {
        const triggerWrap = this.sidebarTrigger.triggerWrap;
        if (triggerWrap && triggerWrap.parentElement === listContainer) {
          triggerWrap.insertAdjacentElement('afterend', this.toolbarEl);
        } else {
          listContainer.insertBefore(this.toolbarEl, listContainer.firstChild);
        }
        return;
      }

      const recentHeader = sel.findRecentHeader(sidebar);
      if (recentHeader) {
        const anchor =
          recentHeader.parentElement && recentHeader.parentElement.classList.contains('rgi-recent-header-row')
            ? recentHeader.parentElement
            : recentHeader;
        anchor.insertAdjacentElement('afterend', this.toolbarEl);
        return;
      }

      sidebar.insertBefore(this.toolbarEl, sidebar.firstChild);
    }

    removeToolbar() {
      if (this.toolbarEl) {
        delete this.toolbarEl.dataset.rgiRenderSig;
        if (this.toolbarEl.isConnected) {
          this.toolbarEl.remove();
        }
      }
    }

    render() {
      if (!this.toolbarEl) return;
      if (this.ctrl.isDeleting) {
        delete this.toolbarEl.dataset.rgiRenderSig;
        if (this.progressView.isMounted()) {
          this.progressView.update();
          return;
        }
        this.toolbarEl.textContent = '';
        this.progressView.mountInto(this.toolbarEl);
        return;
      }
      this.progressView.reset();
      renderSelectionToolbarControls(this.toolbarEl, this.ctrl);
    }

    updateProgressUI() {
      if (!this.toolbarEl || !this.ctrl.isDeleting) return;
      delete this.toolbarEl.dataset.rgiRenderSig;
      if (!this.progressView.isMounted()) {
        this.toolbarEl.textContent = '';
        this.progressView.mountInto(this.toolbarEl);
        return;
      }
      this.progressView.update();
    }
  }

  root.bulkDelete = Object.assign(root.bulkDelete || {}, { BulkDeleteToolbar });
})();
```

### File: src/features/folders/actions.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { showToast } = root.dom;

  const folderActionMethods = {
    async cycleFolderSortMode() {
      const order = ['manual', 'alpha-asc', 'alpha-desc'];
      const cur = this.settings.folderSortMode || 'manual';
      const next = order[(order.indexOf(cur) + 1) % order.length];
      const updated = await root.settings.save({ folderSortMode: next });
      this.updateSettings(updated);
      const labels = {
        manual: 'Manual order (drag to reorder)',
        'alpha-asc': 'Alphabetical (A → Z)',
        'alpha-desc': 'Alphabetical (Z → A)',
      };
      showToast(`Folder sort: ${labels[next]}.`, 'info', 2400);
    },

    async reorderFolder(folderId, targetFolderId, position = 'before') {
      if (!this.store.reorderFolder(folderId, targetFolderId, position)) return false;
      if (this.settings.folderSortMode !== 'manual') {
        const updated = await root.settings.save({ folderSortMode: 'manual' });
        this.settings = { ...this.settings, ...updated };
      }
      await this.store.save();
      this.syncUI();
      return true;
    },

    async moveFolderStep(folderId, delta) {
      if (!this.store.moveFolderStep(folderId, delta)) return false;
      if (this.settings.folderSortMode !== 'manual') {
        const updated = await root.settings.save({ folderSortMode: 'manual' });
        this.settings = { ...this.settings, ...updated };
      }
      await this.store.save();
      this.syncUI();
      return true;
    },

    async moveFolderToParent(folderId, newParentId) {
      if (!this.store.canMoveFolderUnder(folderId, newParentId)) return false;
      const folder = this.store.getFolderById(folderId);
      if (!folder) return false;

      folder.parentId = newParentId || null;
      folder.updatedAt = Date.now();
      if (newParentId) this.store.expandAncestors(newParentId);
      await this.store.save();
      this.syncUI();

      if (newParentId) {
        const parent = this.store.getFolderById(newParentId);
        showToast(`Moved "${folder.name}" into "${parent?.name || 'folder'}".`, 'success');
      } else {
        showToast(`Moved "${folder.name}" to top-level folders.`, 'success');
      }
      return true;
    },

    async assignConversationsToFolder(conversations, folderId) {
      const count = this.store.assignConversations(conversations, folderId);
      if (count > 0) {
        await this.store.save();
        this.syncUI();
        root.features?.bulkDelete?.scheduleSync?.();
        const label = this.store.getFolderPathLabel(folderId);
        showToast(
          count === 1 ? `Moved to "${label}".` : `Moved ${count} conversations to "${label}".`,
          'success'
        );
      }
      return count;
    },

    async unfileConversations(keysOrIds) {
      const removed = this.store.removeConversations(keysOrIds);
      if (removed > 0) {
        await this.store.save();
        this.syncUI();
        root.features?.bulkDelete?.scheduleSync?.();
        showToast(
          removed === 1
            ? 'Returned conversation to Recent.'
            : `Returned ${removed} conversations to Recent.`,
          'info'
        );
      }
      return removed;
    },

    async onConversationsDeleted(deletedIds) {
      if (this.store.removeConversations(deletedIds) > 0) {
        await this.store.save();
        this.scheduleSync();
      }
    },

    async restoreTrashedFolder(folderObj) {
      const ok = this.store.restoreFolder(folderObj);
      if (!ok) return false;
      await this.store.save();
      this.syncUI();
      return true;
    },

    async restoreConversationToFolder(convObj, folderId) {
      const count = this.store.assignConversations([convObj], folderId);
      if (count === 0) return false;
      await this.store.save();
      this.syncUI();
      return true;
    },

    async bulkDeleteFolders(folderIds) {
      const res = this.store.deleteFolders(folderIds);
      if (res.deletedFolders === 0) {
        return { deletedFolders: 0, returnedChats: 0, promotedSubs: 0, deletedSnapshots: [] };
      }

      if (this.newChat.activeFolderId && res.toDelete.has(this.newChat.activeFolderId)) {
        this.newChat.cancel();
      }
      for (const id of res.toDelete) {
        this.selectedFolderIds.delete(id);
      }

      await this.store.save();
      this.syncUI();
      root.features?.bulkDelete?.scheduleSync?.();

      return {
        deletedFolders: res.deletedFolders,
        returnedChats: res.returnedChats,
        promotedSubs: res.promotedSubs,
        deletedSnapshots: res.deletedSnapshots,
      };
    },

    async deleteFolder(folderId) {
      const folder = this.store.getFolderById(folderId);
      if (!folder) return;

      const trashApi = root.features?.trash;
      const res = await this.bulkDeleteFolders([folderId]);

      if (trashApi?.isEnabled() && res.deletedSnapshots.length > 0) {
        await trashApi.moveToTrash({ folders: res.deletedSnapshots });
        const policy = trashApi.getPolicy();
        const extra =
          res.returnedChats > 0
            ? ` · ${res.returnedChats} chat${res.returnedChats > 1 ? 's' : ''} returned to Recent`
            : '';
        showToast(
          `Moved "${folder.name}" to Trash (${
            policy === 'manual' ? 'manual purge' : `auto-purge: ${trashApi.getPolicyLabel()}`
          }${extra}).`,
          'info'
        );
        return;
      }

      const details = [];
      if (res.returnedChats > 0) {
        details.push(`${res.returnedChats} chat${res.returnedChats > 1 ? 's' : ''} returned to Recent`);
      }
      if (res.promotedSubs > 0) {
        details.push(`${res.promotedSubs} subfolder${res.promotedSubs > 1 ? 's' : ''} moved up`);
      }
      showToast(
        details.length > 0
          ? `Deleted "${folder.name}" (${details.join(', ')}).`
          : `Deleted "${folder.name}".`,
        'info'
      );
    },
  };

  root.folders = Object.assign(root.folders || {}, { folderActionMethods });
})();
```

### File: src/features/folders/badge.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon } = root.dom;
  const {
    UI: UI_ICONS,
    FOLDER_COLORS,
    VECTOR_ICON_MAP,
    sanitizeHexColor,
    sanitizeBadgeStyle,
    sanitizeIconValue,
  } = root.icons;

  function contrastTextForHex(hex) {
    const m = String(hex || '').match(/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i);
    if (!m) return '#ffffff';
    const toLin = (c) => {
      const s = parseInt(c, 16) / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    };
    const lum = 0.2126 * toLin(m[1]) + 0.7152 * toLin(m[2]) + 0.0722 * toLin(m[3]);
    return (1.05 / (lum + 0.05)) >= 4.5 ? '#ffffff' : '#1f1f1f';
  }

  function folderInitial(name) {
    const trimmed = String(name || '').trim();
    if (!trimmed) return 'F';
    return (Array.from(trimmed)[0] || 'F').toUpperCase();
  }

  // Notion-style folder badge: supports Filled / Soft / Outline x Auto Initial / Vector SVG / Emoji
  function buildFolderBadge(folder, depth = 0, size = 'sm') {
    const iconVal = sanitizeIconValue(folder.icon || '');
    const color = sanitizeHexColor(folder.color, FOLDER_COLORS[0].hex);
    const styleMode = sanitizeBadgeStyle(folder.badgeStyle, 'filled');
    const isLarge = size === 'lg';
    const svgSize = isLarge ? 18 : 12;

    const isSvg = iconVal.startsWith('svg:') && VECTOR_ICON_MAP.has(iconVal.slice(4));
    const isCustomEmoji = Boolean(iconVal && !isSvg);

    // Subfolders with no custom icon and default filled style render as crisp tinted folder icon
    if (depth > 0 && !iconVal && !isLarge && styleMode === 'filled') {
      return el(
        'span',
        {
          className: 'rgi-sub-folder-icon',
          style: { color },
          attrs: { 'aria-hidden': 'true' },
        },
        [svgIcon(UI_ICONS.folder, 15)]
      );
    }

    const badgeClass = isLarge ? 'rgi-folder-preview-badge' : 'rgi-folder-badge';
    const inlineStyle = {};

    if (isCustomEmoji) {
      if (styleMode === 'filled') {
        inlineStyle.backgroundColor = `${color}28`;
        inlineStyle.border = `1px solid ${color}55`;
      } else if (styleMode === 'soft') {
        inlineStyle.backgroundColor = `${color}1a`;
        inlineStyle.border = '1px solid transparent';
      } else {
        inlineStyle.backgroundColor = 'transparent';
        inlineStyle.border = `1.5px solid ${color}`;
      }
    } else if (styleMode === 'soft') {
      inlineStyle.backgroundColor = `${color}22`;
      inlineStyle.color = color;
      inlineStyle.border = `1px solid ${color}40`;
    } else if (styleMode === 'outline') {
      inlineStyle.backgroundColor = 'transparent';
      inlineStyle.color = color;
      inlineStyle.border = `1.5px solid ${color}`;
    } else {
      inlineStyle.backgroundColor = color;
      inlineStyle.color = contrastTextForHex(color);
      inlineStyle.border = '1px solid transparent';
    }

    const children = [];
    let extraClass = '';
    if (isSvg) {
      children.push(svgIcon(VECTOR_ICON_MAP.get(iconVal.slice(4)), svgSize));
    } else if (isCustomEmoji) {
      extraClass = isLarge ? ' rgi-folder-preview-emoji' : ' rgi-folder-badge-emoji';
      children.push(iconVal);
    } else if (depth > 0) {
      children.push(svgIcon(UI_ICONS.folder, svgSize));
    } else {
      children.push(folderInitial(folder.name));
    }

    return el(
      'span',
      {
        className: `${badgeClass}${extraClass}`,
        style: inlineStyle,
        attrs: { 'aria-hidden': 'true' },
      },
      children
    );
  }

  root.folders = Object.assign(root.folders || {}, {
    folderInitial,
    buildFolderBadge,
  });
})();
```

### File: src/features/folders/chat-row.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon } = root.dom;
  const UI_ICONS = root.icons.UI;

  function buildFiledChatRow(ctrl, item, folder, activeKey, inSelectionMode) {
    const isActive = Boolean(activeKey && activeKey === item.key);
    return el(
      'div',
      {
        className: `rgi-folder-chat${isActive ? ' rgi-folder-chat-active' : ''}`,
        attrs: {
          role: 'button',
          tabindex: '0',
          draggable: inSelectionMode ? 'false' : 'true',
          title: item.title,
        },
        dataset: { rgiOwned: 'true', rgiChatKey: item.key, rgiFolderId: folder.id },
        events: {
          click: (e) => {
            e.stopPropagation();
            ctrl.openFiledConversation(item, e);
          },
          auxclick: (e) => {
            if (e.button === 1) {
              e.preventDefault();
              e.stopPropagation();
              ctrl.openFiledConversation(item, e);
            }
          },
          keydown: (e) => {
            if (e.target !== e.currentTarget) return;
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              e.stopPropagation();
              ctrl.openFiledConversation(item, e);
            }
          },
        },
      },
      [
        svgIcon(UI_ICONS.chat, 13),
        el('span', { className: 'rgi-folder-chat-title', text: item.title }),
        !inSelectionMode
          ? el(
              'button',
              {
                className: 'rgi-icon-btn rgi-icon-btn-sm rgi-folder-action-btn rgi-folder-chat-remove',
                attrs: {
                  type: 'button',
                  title: 'Remove from folder (returns to Recent)',
                  'aria-label': `Remove ${item.title} from ${folder.name}`,
                },
                events: {
                  click: (e) => {
                    e.stopPropagation();
                    ctrl.unfileConversations([item.key]);
                  },
                },
              },
              [svgIcon(UI_ICONS.close, 13)]
            )
          : null,
      ]
    );
  }

  root.folders = Object.assign(root.folders || {}, { buildFiledChatRow });
})();
```

### File: src/features/folders/controller.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { hasExternalMutations, syncTheme, log } = root.dom;
  const sel = root.selectors;
  const {
    FoldersStore,
    buildFolderBadge,
    FolderNewChatManager,
    FoldersTreeView,
    buildFolderEditorModal,
    buildMoveModal,
    openFiledConversation,
    folderSelectionMethods,
    folderActionMethods,
  } = root.folders;

  class FoldersFeature {
    constructor() {
      this.settings = { ...root.settings.DEFAULTS };
      this.store = new FoldersStore();
      this.newChat = new FolderNewChatManager(this);
      this.treeView = new FoldersTreeView(this);

      this.mounted = false;
      this.modalEl = null;
      this.selectedFolderIds = new Set();

      this.syncTimer = null;
      this.observer = null;
      this.resizeObserver = null;
      this.observedSidebar = null;

      this._onMutations = this._onMutations.bind(this);
      this._onKeyDown = this._onKeyDown.bind(this);
    }

    isEnabled() {
      return Boolean(this.settings.enableFolders);
    }

    getFolders() {
      return this.store.state.folders.slice();
    }

    getFolderById(folderId) {
      return this.store.getFolderById(folderId);
    }

    getFolderPathLabel(folderId) {
      return this.store.getFolderPathLabel(folderId);
    }

    buildFolderBadge(folder, depth = 0, size = 'sm') {
      return buildFolderBadge(folder, depth, size);
    }

    getFolderInfoForConversation(convId) {
      return this.store.getFolderInfoForConversation(convId);
    }

    getItemsInSelectedFolders(folderIds) {
      return this.store.getItemsInFolders(folderIds);
    }

    getStateSnapshot() {
      const st = this.store.state;
      return {
        foldersEnabled: this.isEnabled(),
        folderCount: st.folders.length,
        topFolderCount: st.folders.filter((f) => !f.parentId).length,
        filedCount: Object.keys(st.items).length,
      };
    }

    async init(initialSettings) {
      if (this.mounted) return;
      this.mounted = true;
      this.settings = { ...this.settings, ...initialSettings };

      await this.store.load();
      this.store.listenToChanges(() => this.scheduleSync());

      this.treeView.initDragListeners();
      document.addEventListener('keydown', this._onKeyDown, true);

      this.observer = new MutationObserver(this._onMutations);
      if (document.body) {
        this.observer.observe(document.body, { childList: true, subtree: true });
      }

      await this.newChat.init();
      syncTheme();
      this.syncUI();
      log('debug', 'FoldersFeature initialized');
    }

    updateSettings(nextSettings) {
      const wasEnabled = this.isEnabled();
      this.settings = { ...this.settings, ...nextSettings };
      const nowEnabled = this.isEnabled();

      if (wasEnabled && !nowEnabled) {
        this.clearFolderSelection();
        this.newChat.cancel();
        this.closeModal();
        this.teardownUI();
      } else {
        this.syncUI();
      }

      root.features?.bulkDelete?.scheduleSync?.();
    }

    _onMutations(mutations) {
      if (!this.isEnabled() || root.isBulkOperationActive) return;
      if (hasExternalMutations(mutations, sel.isOwnedByExtension, { ignoreMainChat: true })) {
        this.scheduleSync();
      }
    }

    scheduleSync() {
      if (this.syncTimer !== null) return;
      this.syncTimer = setTimeout(() => {
        this.syncTimer = null;
        syncTheme();
        this.syncUI();
      }, 130);
    }

    onRouteChange() {
      if (!this.isEnabled()) return;
      this.newChat.checkCapture();
      this.scheduleSync();
    }

    teardownUI() {
      if (this.resizeObserver) {
        this.resizeObserver.disconnect();
        this.resizeObserver = null;
        this.observedSidebar = null;
      }
      this.treeView.teardown();
      this.newChat.removePill();
    }

    renderSection() {
      if (this.treeView.sectionEl && this.treeView.sectionEl.isConnected) {
        this.treeView.render();
      }
    }

    syncUI() {
      if (!sel.isGeminiAppPage()) return;
      if (!this.isEnabled()) {
        this.teardownUI();
        return;
      }

      const sidebar = sel.findSidebarRoot();
      if (!sidebar) return;

      if (typeof ResizeObserver !== 'undefined' && this.observedSidebar !== sidebar) {
        if (this.resizeObserver) this.resizeObserver.disconnect();
        this.observedSidebar = sidebar;
        this.resizeObserver = new ResizeObserver(() => this.scheduleSync());
        this.resizeObserver.observe(sidebar);
      }

      const sidebarWidth = sidebar.getBoundingClientRect().width;
      if (sidebarWidth > 0 && sidebarWidth < 150) {
        if (this.treeView.sectionEl && this.treeView.sectionEl.isConnected) {
          this.treeView.sectionEl.remove();
        }
        return;
      }

      sel.preserveSidebarScroll(sidebar, () => {
        this.treeView.syncRecentRows(sidebar);
        if (this.treeView.ensureMounted(sidebar)) {
          this.treeView.render();
        }
      });
      this.newChat.renderPill();
    }

    startNewChatInFolder(folderId) {
      return this.newChat.startInFolder(folderId);
    }

    openFiledConversation(item, event = null) {
      return openFiledConversation(this, item, event);
    }

    closeModal(silent = false) {
      const wasOpen = Boolean(this.modalEl && this.modalEl.isConnected);
      if (wasOpen) this.modalEl.remove();
      this.modalEl = null;
      if (wasOpen && !silent) this.renderSection();
    }

    _onKeyDown(event) {
      if (!event.isTrusted) return;
      if (event.key === 'Escape' && this.modalEl && this.modalEl.isConnected) {
        event.preventDefault();
        this.closeModal();
      }
    }

    openFolderEditorModal(folder = null, defaultParentId = null, onSaved = null) {
      this.closeModal(true);
      const { backdrop, focusInitial } = buildFolderEditorModal(this, {
        folder,
        defaultParentId,
        onSaved,
      });
      this.modalEl = backdrop;
      document.body.appendChild(backdrop);
      this.renderSection();
      focusInitial();
    }

    openMoveModal(conversations, onDone = null) {
      if (!Array.isArray(conversations) || conversations.length === 0) return;
      this.closeModal(true);
      const { backdrop, focusInitial } = buildMoveModal(this, conversations, onDone);
      this.modalEl = backdrop;
      document.body.appendChild(backdrop);
      this.renderSection();
      focusInitial();
    }
  }

  Object.assign(FoldersFeature.prototype, folderSelectionMethods, folderActionMethods);

  root.features = root.features || {};
  root.features.folders = new FoldersFeature();
})();
```

### File: src/features/folders/drag-drop.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { canonicalKey } = root.dom;
  const sel = root.selectors;

  // Manages Drag & Drop for conversations (Recent <-> Folders) and nesting/promoting folders
  class FoldersDragDrop {
    constructor(controller) {
      this.ctrl = controller;

      this._onDragStart = this._onDragStart.bind(this);
      this._onDragEnd = this._onDragEnd.bind(this);
      this._onDragOverRecent = this._onDragOverRecent.bind(this);
      this._onDropRecent = this._onDropRecent.bind(this);
    }

    get activeDrag() {
      return root.activeDrag || null;
    }

    set activeDrag(val) {
      root.activeDrag = val;
    }

    get store() {
      return this.ctrl.store;
    }

    init() {
      document.addEventListener('dragstart', this._onDragStart, false);
      document.addEventListener('dragend', this._onDragEnd, false);
      document.addEventListener('dragover', this._onDragOverRecent, false);
      document.addEventListener('drop', this._onDropRecent, false);
    }

    clearVisuals() {
      document.documentElement.classList.remove('rgi-dragging-chat');
      document
        .querySelectorAll('.rgi-drop-target-hover, .rgi-drop-before, .rgi-drop-after')
        .forEach((node) => {
          node.classList.remove('rgi-drop-target-hover', 'rgi-drop-before', 'rgi-drop-after');
        });
    }

    // Allows dropping a subfolder onto the "Folders" header to promote it to top-level
    attachHeaderDropTarget(headerEl) {
      headerEl.addEventListener('dragover', (e) => {
        if (!this.activeDrag || this.activeDrag.kind !== 'folder') return;
        if (!this.store.canMoveFolderUnder(this.activeDrag.folderId, null)) return;
        e.preventDefault();
        e.stopPropagation();
        if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
        headerEl.classList.add('rgi-drop-target-hover');
      });
      headerEl.addEventListener('dragleave', (e) => {
        if (!headerEl.contains(e.relatedTarget)) {
          headerEl.classList.remove('rgi-drop-target-hover');
        }
      });
      headerEl.addEventListener('drop', (e) => {
        if (!e.isTrusted || !this.activeDrag || this.activeDrag.kind !== 'folder') return;
        e.preventDefault();
        e.stopPropagation();
        headerEl.classList.remove('rgi-drop-target-hover');
        const dragged = this.activeDrag;
        this.activeDrag = null;
        this.clearVisuals();
        if (this.store.canMoveFolderUnder(dragged.folderId, null)) {
          this.ctrl.moveFolderToParent(dragged.folderId, null);
        }
      });
    }

    // Allows dropping conversations onto a folder, or folders before/after (reorder) or inside (nest)
    attachFolderRowDropTarget(rowEl, folder, inSelectionMode) {
      const resolveFolderDropZone = (event) => {
        const rect = rowEl.getBoundingClientRect();
        if (!rect.height) return 'inside';
        const relY = (event.clientY - rect.top) / rect.height;
        const canReorder = this.store.canReorderFolderRelativeTo(this.activeDrag.folderId, folder.id);
        const canNest = this.store.canMoveFolderUnder(this.activeDrag.folderId, folder.id);
        if (canReorder && relY < 0.28) return 'before';
        if (canReorder && relY > 0.72) return 'after';
        if (canNest) return 'inside';
        if (canReorder) return relY < 0.5 ? 'before' : 'after';
        return null;
      };

      const clearRowClasses = () => {
        rowEl.classList.remove('rgi-drop-target-hover', 'rgi-drop-before', 'rgi-drop-after');
      };

      rowEl.addEventListener('dragover', (e) => {
        if (!this.activeDrag || inSelectionMode) return;
        if (this.activeDrag.kind === 'folder') {
          const zone = resolveFolderDropZone(e);
          if (!zone) return;
          e.preventDefault();
          e.stopPropagation();
          if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
          clearRowClasses();
          rowEl.classList.add(
            zone === 'before'
              ? 'rgi-drop-before'
              : zone === 'after'
                ? 'rgi-drop-after'
                : 'rgi-drop-target-hover'
          );
          return;
        }
        e.preventDefault();
        e.stopPropagation();
        if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
        rowEl.classList.add('rgi-drop-target-hover');
      });
      rowEl.addEventListener('dragleave', (e) => {
        if (!rowEl.contains(e.relatedTarget)) {
          clearRowClasses();
        }
      });
      rowEl.addEventListener('drop', (e) => {
        if (!e.isTrusted || !this.activeDrag || inSelectionMode) return;
        e.preventDefault();
        e.stopPropagation();
        const dragged = this.activeDrag;
        const zone = dragged.kind === 'folder' ? resolveFolderDropZone(e) : 'inside';
        clearRowClasses();
        this.activeDrag = null;
        this.clearVisuals();

        if (dragged.kind === 'folder') {
          if (zone === 'before' || zone === 'after') {
            this.ctrl.reorderFolder(dragged.folderId, folder.id, zone);
          } else if (zone === 'inside' && this.store.canMoveFolderUnder(dragged.folderId, folder.id)) {
            this.ctrl.moveFolderToParent(dragged.folderId, folder.id);
          }
          return;
        }
        if (dragged.kind === 'chat' && dragged.fromFolderId !== folder.id) {
          this.ctrl.assignConversationsToFolder([dragged], folder.id);
        }
      });
    }

    _onDragStart(event) {
      if (!event.isTrusted || !this.ctrl.isEnabled() || root.features?.bulkDelete?.selectionMode) return;
      const target = event.target;
      if (!(target instanceof Element)) return;

      const folderChat = target.closest('.rgi-folder-chat[data-rgi-chat-key]');
      if (folderChat) {
        const item = this.store.state.items[folderChat.dataset.rgiChatKey];
        if (!item) return;
        this.activeDrag = {
          kind: 'chat',
          key: item.key,
          id: item.id,
          rawId: item.rawId,
          title: item.title,
          url: item.url,
          fromFolderId: item.folderId,
        };
        if (event.dataTransfer) {
          event.dataTransfer.effectAllowed = 'move';
          event.dataTransfer.setData('text/plain', item.title);
        }
        document.documentElement.classList.add('rgi-dragging-chat');
        return;
      }

      const folderRow = target.closest('.rgi-folder-row[data-rgi-drag-folder-id]');
      if (folderRow) {
        const folder = this.store.getFolderById(folderRow.dataset.rgiDragFolderId);
        if (!folder) return;
        this.activeDrag = { kind: 'folder', folderId: folder.id };
        if (event.dataTransfer) {
          event.dataTransfer.effectAllowed = 'move';
          event.dataTransfer.setData('text/plain', folder.name);
        }
        document.documentElement.classList.add('rgi-dragging-chat');
        return;
      }

      const recentRow = target.closest('[data-rgi-drag-conv-id]');
      if (recentRow) {
        const conv = sel.findConversationById(recentRow.dataset.rgiDragConvId, {
          includeHiddenByFolders: true,
        });
        if (!conv) return;
        const key = canonicalKey(conv.id);
        if (!key) return;
        const existing = this.store.state.items[key];
        this.activeDrag = {
          kind: 'chat',
          key,
          id: conv.id,
          rawId: conv.rawId,
          title: conv.title,
          url: conv.url || sel.buildConversationUrl(conv.rawId),
          fromFolderId: existing ? existing.folderId : null,
        };
        if (event.dataTransfer) {
          event.dataTransfer.effectAllowed = 'move';
          event.dataTransfer.setData('text/plain', conv.title);
        }
        document.documentElement.classList.add('rgi-dragging-chat');
      }
    }

    _onDragEnd() {
      this.activeDrag = null;
      this.clearVisuals();
    }

    _onDragOverRecent(event) {
      if (!this.activeDrag || this.activeDrag.kind !== 'chat' || !this.activeDrag.fromFolderId) return;
      const target = event.target;
      if (!(target instanceof Element) || target.closest('.rgi-folders-section')) return;
      if (!target.closest('conversations-list, [data-test-id="all-conversations"], .conversations-container')) {
        return;
      }
      event.preventDefault();
      if (event.dataTransfer) event.dataTransfer.dropEffect = 'move';
    }

    _onDropRecent(event) {
      if (!event.isTrusted || !this.activeDrag || this.activeDrag.kind !== 'chat' || !this.activeDrag.fromFolderId) {
        return;
      }
      const target = event.target;
      if (!(target instanceof Element) || target.closest('.rgi-folders-section')) return;
      if (!target.closest('conversations-list, [data-test-id="all-conversations"], .conversations-container')) {
        return;
      }
      event.preventDefault();
      const dragged = this.activeDrag;
      this.activeDrag = null;
      this.clearVisuals();
      this.ctrl.unfileConversations([dragged.key]);
    }
  }

  root.folders = Object.assign(root.folders || {}, { FoldersDragDrop });
})();
```

### File: src/features/folders/editor-instructions.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon, showToast } = root.dom;
  const UI_ICONS = root.icons.UI;

  function buildEditorInstructionsField({ store, folder, nameInput, getSelectedParentId, refreshPreview }) {
    const instHint = el('span', { className: 'rgi-field-hint' });

    const updateHint = () => {
      const parentId = getSelectedParentId();
      if (parentId) {
        const inherited = store.getEffectiveInstructions(parentId);
        if (inherited.sourceFolder) {
          instHint.textContent = `Stored locally. Leave blank to inherit instructions from "${inherited.sourceFolder.name}".`;
          return;
        }
      }
      instHint.textContent =
        'Stored locally. Pre-fills your prompt when clicking + on this folder (subfolders inherit automatically).';
    };

    const instructionsArea = el('textarea', {
      className: 'rgi-field-textarea',
      attrs: {
        rows: '3',
        maxlength: '4000',
        placeholder: 'Optional: context or prompt instructions to pre-fill when starting a new chat…',
      },
    });
    instructionsArea.value = folder ? folder.instructions || '' : '';

    const handoffApi = root.handoff;
    const mdFileInput = el('input', {
      attrs: {
        type: 'file',
        accept: '.md,.markdown,.txt,text/markdown,text/plain',
        hidden: true,
        'aria-label': 'Import Antigravity Rule or Skill Markdown file',
      },
    });

    const getExportMeta = () => {
      const folderName = nameInput.value.trim() || (folder ? folder.name : 'Folder');
      const parentId = getSelectedParentId();
      const parentPath = parentId ? store.getFolderPathLabel(parentId) : '';
      return {
        folderName,
        folderPath: parentPath ? `${parentPath} / ${folderName}` : folderName,
        instructions: instructionsArea.value.trim(),
      };
    };

    const exportRuleBtn = el(
      'button',
      {
        className: 'rgi-md-chip-btn',
        attrs: { type: 'button', title: 'Export instructions as an Antigravity Rule (.md)' },
        events: {
          click: () => {
            if (!handoffApi) return;
            const meta = getExportMeta();
            if (!meta.instructions) return;
            const filename = `${handoffApi.slugify(meta.folderName, 'groupir-rule')}.md`;
            handoffApi.downloadTextFile(filename, handoffApi.buildRuleMarkdown(meta));
            showToast(`Exported Antigravity Rule (${filename}).`, 'success');
          },
        },
      },
      [svgIcon(UI_ICONS.download, 12), el('span', { text: 'Rule .md' })]
    );

    const exportSkillBtn = el(
      'button',
      {
        className: 'rgi-md-chip-btn',
        attrs: { type: 'button', title: 'Export instructions as an Antigravity Skill (SKILL.md)' },
        events: {
          click: () => {
            if (!handoffApi) return;
            const meta = getExportMeta();
            if (!meta.instructions) return;
            handoffApi.downloadTextFile('SKILL.md', handoffApi.buildSkillMarkdown(meta));
            showToast('Exported Antigravity Skill (SKILL.md).', 'success');
          },
        },
      },
      [svgIcon(UI_ICONS.download, 12), el('span', { text: 'Skill .md' })]
    );

    const importMdBtn = el(
      'button',
      {
        className: 'rgi-md-chip-btn',
        attrs: { type: 'button', title: 'Import an Antigravity Rule or SKILL.md into instructions' },
        events: { click: () => mdFileInput.click() },
      },
      [svgIcon(UI_ICONS.upload, 12), el('span', { text: 'Import .md' })]
    );

    const syncMdExportState = () => {
      const hasText = Boolean(instructionsArea.value.trim());
      exportRuleBtn.disabled = !hasText;
      exportSkillBtn.disabled = !hasText;
    };

    mdFileInput.addEventListener('change', async () => {
      const file = mdFileInput.files && mdFileInput.files[0];
      mdFileInput.value = '';
      if (!file || !handoffApi) return;
      if (file.size > 256 * 1024) {
        showToast('Markdown file exceeds the 256 KB safety limit.', 'error');
        return;
      }
      try {
        const text = await file.text();
        const parsed = handoffApi.parseMarkdownInstructionFile(text);
        if (!parsed.ok) {
          showToast(parsed.error, 'error');
          return;
        }
        instructionsArea.value = parsed.body;
        if (!nameInput.value.trim() && parsed.name) {
          nameInput.value = parsed.name.slice(0, 60);
          refreshPreview();
        }
        syncMdExportState();
        showToast(
          parsed.truncated
            ? 'Imported Markdown instructions (trimmed to 4,000 chars).'
            : `Imported instructions from "${file.name}".`,
          'success'
        );
      } catch {
        showToast('Could not read the selected Markdown file.', 'error');
      }
    });

    instructionsArea.addEventListener('input', syncMdExportState);
    syncMdExportState();
    updateHint();

    const fieldEl = el('div', { className: 'rgi-field' }, [
      el('div', { className: 'rgi-field-label-row' }, [
        el('span', { className: 'rgi-field-label', text: 'Local default instructions (optional)' }),
        handoffApi
          ? el('div', { className: 'rgi-md-chip-group' }, [
              importMdBtn,
              exportRuleBtn,
              exportSkillBtn,
              mdFileInput,
            ])
          : null,
      ]),
      instructionsArea,
      instHint,
    ]);

    return { fieldEl, instructionsArea, updateHint };
  }

  root.folders = Object.assign(root.folders || {}, { buildEditorInstructionsField });
})();
```

### File: src/features/folders/editor-location.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon, showToast } = root.dom;
  const UI_ICONS = root.icons.UI;
  const { MAX_DEPTH } = root.folders;

  function buildLocationAndOrderField({ ctrl, store, folder, isEdit, initialParentId, onParentChange }) {
    const parentSelect = el('select', { className: 'rgi-field-input rgi-field-select' });
    const rootOpt = el('option', { text: 'Top-level folder' });
    rootOpt.value = '';
    parentSelect.appendChild(rootOpt);

    const subtreeHeight = isEdit ? store.getMaxSubtreeHeight(folder.id) : 0;
    for (const { folder: candidate, depth } of store.getFlattenedTree()) {
      if (isEdit && store.isDescendant(candidate.id, folder.id)) continue;
      if (depth + 1 + subtreeHeight > MAX_DEPTH) continue;
      const prefix = depth === 0 ? '' : '— '.repeat(depth);
      const opt = el('option', { text: `${prefix}${candidate.name}` });
      opt.value = candidate.id;
      parentSelect.appendChild(opt);
    }
    parentSelect.value = initialParentId || '';

    parentSelect.addEventListener('change', () => {
      onParentChange(parentSelect.value || null);
    });

    const fieldEl =
      store.state.folders.length > 0
        ? el('div', { className: 'rgi-field' }, [
            el('div', { className: 'rgi-field-label-row' }, [
              el('span', { className: 'rgi-field-label', text: 'Location & order' }),
              isEdit
                ? el('div', { className: 'rgi-md-chip-group' }, [
                    el(
                      'button',
                      {
                        className: 'rgi-md-chip-btn',
                        attrs: { type: 'button', title: 'Move folder up in list' },
                        events: {
                          click: async () => {
                            const moved = await ctrl.moveFolderStep(folder.id, -1);
                            if (moved) showToast(`Moved "${folder.name}" up.`, 'info', 1800);
                          },
                        },
                      },
                      [svgIcon(UI_ICONS.arrowUp, 12), el('span', { text: 'Up' })]
                    ),
                    el(
                      'button',
                      {
                        className: 'rgi-md-chip-btn',
                        attrs: { type: 'button', title: 'Move folder down in list' },
                        events: {
                          click: async () => {
                            const moved = await ctrl.moveFolderStep(folder.id, 1);
                            if (moved) showToast(`Moved "${folder.name}" down.`, 'info', 1800);
                          },
                        },
                      },
                      [svgIcon(UI_ICONS.arrowDown, 12), el('span', { text: 'Down' })]
                    ),
                  ])
                : null,
            ]),
            parentSelect,
          ])
        : null;

    return { fieldEl, parentSelect };
  }

  root.folders = Object.assign(root.folders || {}, { buildLocationAndOrderField });
})();
```

### File: src/features/folders/editor-modal.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon, showToast, createModalDialog, buildModalHeader } = root.dom;
  const { UI: UI_ICONS, FOLDER_COLORS } = root.icons;
  const {
    buildFolderBadge,
    buildColorPicker,
    buildIconStudio,
    buildLocationAndOrderField,
    buildEditorInstructionsField,
  } = root.folders;

  function buildFolderEditorModal(ctrl, { folder = null, defaultParentId = null, onSaved = null } = {}) {
    const store = ctrl.store;
    const isEdit = Boolean(folder);
    const initialParentId = isEdit ? folder.parentId || null : defaultParentId || null;
    const initialParent = store.getFolderById(initialParentId);
    const trashEnabled = Boolean(root.features?.trash?.isEnabled());

    let selectedColor = folder
      ? folder.color
      : initialParent
        ? initialParent.color
        : FOLDER_COLORS[0].hex;
    let selectedParentId = initialParentId;
    let selectedIcon = folder ? folder.icon || '' : '';
    let selectedBadgeStyle = folder ? folder.badgeStyle || 'filled' : 'filled';

    const previewHost = el('div', { className: 'rgi-folder-preview-host' });

    const nameInput = el('input', {
      className: 'rgi-field-input rgi-folder-name-input',
      attrs: {
        type: 'text',
        placeholder: selectedParentId ? 'e.g. Frontend, Research…' : 'e.g. Work, Coding, Personal…',
        maxlength: '60',
        required: true,
      },
    });
    nameInput.value = folder ? folder.name : '';

    const refreshPreview = () => {
      previewHost.textContent = '';
      previewHost.appendChild(
        buildFolderBadge(
          {
            name: nameInput.value || 'Folder',
            icon: selectedIcon,
            color: selectedColor,
            badgeStyle: selectedBadgeStyle,
          },
          selectedParentId ? 1 : 0,
          'lg'
        )
      );
    };
    nameInput.addEventListener('input', refreshPreview);

    const colorPickerEl = buildColorPicker({
      initialColor: selectedColor,
      onChange: (nextColor) => {
        selectedColor = nextColor;
        refreshPreview();
      },
    });

    const iconStudioEl = buildIconStudio({
      initialIcon: selectedIcon,
      initialStyle: selectedBadgeStyle,
      onIconChange: (nextIcon) => {
        selectedIcon = nextIcon;
        refreshPreview();
      },
      onStyleChange: (nextStyle) => {
        selectedBadgeStyle = nextStyle;
        refreshPreview();
      },
    });

    const instructionsField = buildEditorInstructionsField({
      store,
      folder,
      nameInput,
      getSelectedParentId: () => selectedParentId,
      refreshPreview,
    });

    const locationField = buildLocationAndOrderField({
      ctrl,
      store,
      folder,
      isEdit,
      initialParentId,
      onParentChange: (nextParentId) => {
        selectedParentId = nextParentId;
        refreshPreview();
        instructionsField.updateHint();
      },
    });

    refreshPreview();

    const errorMsg = el('div', { className: 'rgi-field-error' });

    const submit = async () => {
      const trimmedName = nameInput.value.trim();
      if (!trimmedName) {
        errorMsg.textContent = 'Please enter a folder name.';
        nameInput.focus();
        return;
      }

      const savedFolder = store.upsertFolder(isEdit ? folder : null, {
        name: trimmedName,
        icon: selectedIcon,
        badgeStyle: selectedBadgeStyle,
        color: selectedColor,
        instructions: instructionsField.instructionsArea.value.trim(),
        parentId: locationField.parentSelect.value || null,
      });

      await store.save();
      ctrl.closeModal();
      ctrl.syncUI();
      showToast(
        isEdit
          ? `Updated "${savedFolder.name}".`
          : `Created ${savedFolder.parentId ? 'subfolder' : 'folder'} "${savedFolder.name}".`,
        'success'
      );
      if (typeof onSaved === 'function') onSaved(savedFolder);
    };

    const form = el(
      'form',
      {
        className: 'rgi-modal-form rgi-scroll-list',
        events: {
          submit: (e) => {
            e.preventDefault();
            submit();
          },
        },
      },
      [
        el('div', { className: 'rgi-panel rgi-identity-card' }, [
          previewHost,
          el('label', { className: 'rgi-field rgi-field-grow' }, [
            el('span', { className: 'rgi-field-label', text: 'Folder name' }),
            nameInput,
          ]),
        ]),
        el('div', { className: 'rgi-field' }, [
          el('span', { className: 'rgi-field-label', text: 'Color' }),
          colorPickerEl,
        ]),
        el('div', { className: 'rgi-field' }, [
          el('span', { className: 'rgi-field-label', text: 'Icon & badge style' }),
          iconStudioEl,
        ]),
        locationField.fieldEl,
        instructionsField.fieldEl,
        errorMsg,
      ]
    );

    const leftActions = isEdit
      ? [
          el(
            'button',
            {
              className: 'rgi-btn rgi-btn-danger-ghost',
              attrs: {
                type: 'button',
                title: trashEnabled
                  ? 'Moves only the folder to Trash — chats return safely to Recent'
                  : 'Deletes only the folder — chats return safely to Recent',
              },
              events: {
                click: async () => {
                  await ctrl.deleteFolder(folder.id);
                  ctrl.closeModal();
                },
              },
            },
            [svgIcon(UI_ICONS.trash, 14), el('span', { text: trashEnabled ? 'Move to Trash' : 'Delete' })]
          ),
        ]
      : [];

    const modalHeading = isEdit
      ? folder.parentId
        ? 'Edit subfolder'
        : 'Edit folder'
      : initialParentId
        ? 'New subfolder'
        : 'New folder';

    const modalSubtitle = isEdit
      ? 'Customize badge appearance, location, or local prompt instructions.'
      : initialParent
        ? `Nested inside "${initialParent.name}".`
        : 'Organize Gemini conversations with custom badges and local instructions.';

    const { backdrop } = createModalDialog({
      titleId: 'rgi-folder-modal-title',
      dialogClass: 'rgi-modal-folder',
      onClose: () => ctrl.closeModal(),
      children: [
        buildModalHeader({
          titleId: 'rgi-folder-modal-title',
          title: modalHeading,
          subtitle: modalSubtitle,
          icon: isEdit ? UI_ICONS.folder : UI_ICONS.newFolder,
          badgeVariant: 'accent',
          onClose: () => ctrl.closeModal(),
        }),
        form,
        el('div', { className: 'rgi-modal-actions rgi-modal-actions-split' }, [
          el('div', { className: 'rgi-modal-actions-left' }, leftActions),
          el('div', { className: 'rgi-modal-actions-right' }, [
            el('button', {
              className: 'rgi-btn rgi-btn-secondary',
              text: 'Cancel',
              attrs: { type: 'button' },
              events: { click: () => ctrl.closeModal() },
            }),
            el('button', {
              className: 'rgi-btn rgi-btn-primary',
              text: isEdit ? 'Save' : 'Create',
              attrs: { type: 'button' },
              events: { click: submit },
            }),
          ]),
        ]),
      ],
    });

    return {
      backdrop,
      focusInitial: () => { nameInput.focus(); nameInput.select(); },
    };
  }

  root.folders = Object.assign(root.folders || {}, { buildFolderEditorModal });
})();
```

### File: src/features/folders/move-modal.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon, canonicalKey, createModalDialog, buildModalHeader } = root.dom;
  const UI_ICONS = root.icons.UI;
  const { buildFolderBadge } = root.folders;

  // Builds the "Move conversations to folder" modal picker
  function buildMoveModal(ctrl, conversations, onDone = null) {
    const store = ctrl.store;
    const count = conversations.length;
    const anyCurrentlyFiled = conversations.some((c) => Boolean(store.state.items[canonicalKey(c.id)]));

    const listEl = el('div', { className: 'rgi-move-list rgi-scroll-list' });

    for (const { folder, depth } of store.getFlattenedTree(null, 0, [], ctrl.settings.folderSortMode || 'manual')) {
      const totalCount = store.getRecursiveItemCount(folder.id);
      listEl.appendChild(
        el(
          'button',
          {
            className: `rgi-move-option${depth > 0 ? ' rgi-move-option-sub' : ''}`,
            style: depth > 0 ? { '--rgi-depth': String(depth) } : undefined,
            attrs: { type: 'button' },
            events: {
              click: async () => {
                ctrl.closeModal();
                await ctrl.assignConversationsToFolder(conversations, folder.id);
                if (typeof onDone === 'function') onDone();
              },
            },
          },
          [
            buildFolderBadge(folder, depth, 'sm'),
            el('span', { className: 'rgi-move-option-name', text: folder.name }),
            el('span', { className: 'rgi-pill-muted', text: String(totalCount) }),
          ]
        )
      );
    }

    listEl.appendChild(
      el(
        'button',
        {
          className: 'rgi-move-option rgi-move-option-new',
          attrs: { type: 'button' },
          events: {
            click: () => {
              ctrl.openFolderEditorModal(null, null, async (createdFolder) => {
                await ctrl.assignConversationsToFolder(conversations, createdFolder.id);
                if (typeof onDone === 'function') onDone();
              });
            },
          },
        },
        [
          svgIcon(UI_ICONS.plus, 16),
          el('span', { className: 'rgi-move-option-name', text: 'New folder or subfolder…' }),
        ]
      )
    );

    if (anyCurrentlyFiled) {
      listEl.appendChild(
        el(
          'button',
          {
            className: 'rgi-move-option rgi-move-option-unfile',
            attrs: { type: 'button' },
            events: {
              click: async () => {
                ctrl.closeModal();
                await ctrl.unfileConversations(conversations.map((c) => c.id));
                if (typeof onDone === 'function') onDone();
              },
            },
          },
          [
            svgIcon(UI_ICONS.unfile, 16),
            el('span', { className: 'rgi-move-option-name', text: 'Remove from folder (return to Recent)' }),
          ]
        )
      );
    }

    const cancelBtn = el('button', {
      className: 'rgi-btn rgi-btn-secondary',
      text: 'Cancel',
      attrs: { type: 'button' },
      events: { click: () => ctrl.closeModal() },
    });

    const { backdrop } = createModalDialog({
      titleId: 'rgi-move-modal-title',
      dialogClass: 'rgi-modal-move',
      onClose: () => ctrl.closeModal(),
      children: [
        buildModalHeader({
          titleId: 'rgi-move-modal-title',
          title: `Move ${count} conversation${count > 1 ? 's' : ''}`,
          subtitle: 'Choose a destination folder or subfolder.',
          icon: UI_ICONS.folderMove,
          badgeVariant: 'accent',
          onClose: () => ctrl.closeModal(),
        }),
        listEl,
        el('div', { className: 'rgi-modal-actions' }, [cancelBtn]),
      ],
    });

    return {
      backdrop,
      focusInitial: () => cancelBtn.focus(),
    };
  }

  root.folders = Object.assign(root.folders || {}, { buildMoveModal });
})();
```

### File: src/features/folders/navigation.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { showToast, canonicalKey } = root.dom;
  const sel = root.selectors;

  const VALID_CONV_URL_RE =
    /^(?:https:\/\/gemini\.google\.com)?(?:\/u\/\d+)?\/(?:app|gem\/[a-zA-Z0-9_-]{2,})\/[a-zA-Z0-9_-]{4,}(?:[/?#]|$)/;

  function resolveConversationTargetUrl(item, live) {
    const liveAnchor =
      (live?.linkEl?.matches?.('a[href*="/app/"], a[href*="/gem/"]') ? live.linkEl : null) ||
      live?.linkEl?.querySelector?.('a[href*="/app/"], a[href*="/gem/"]') ||
      live?.rowEl?.querySelector?.('a[href*="/app/"], a[href*="/gem/"]');
    const liveHref = liveAnchor?.getAttribute('href');
    if (liveHref && VALID_CONV_URL_RE.test(liveHref)) {
      return liveHref;
    }

    if (live?.url && VALID_CONV_URL_RE.test(live.url)) {
      return live.url;
    }
    if (item?.url && VALID_CONV_URL_RE.test(item.url)) {
      return item.url;
    }

    const built = sel.buildConversationUrl(item?.rawId || item?.key);
    return VALID_CONV_URL_RE.test(built) ? built : null;
  }

  function openFiledConversation(ctrl, item, event = null) {
    if (!item) return;
    if (ctrl.newChat.pending) {
      ctrl.newChat.cancel();
    }

    const live = sel.findConversationById(item.id || item.rawId || item.key, {
      includeHiddenByFolders: true,
    });
    const targetUrl = resolveConversationTargetUrl(item, live);

    if (event && (event.ctrlKey || event.metaKey || event.button === 1)) {
      if (targetUrl) {
        window.open(targetUrl, '_blank', 'noopener,noreferrer');
      }
      return;
    }

    const currentInfo = sel.getCurrentConversationInfo();
    const currentKey = currentInfo ? canonicalKey(currentInfo.id) : null;
    if (currentKey && item.key && currentKey === item.key) {
      return;
    }

    const beforeHref = window.location.href;

    if (live && live.rowEl && live.rowEl.isConnected) {
      const clickTarget =
        (live.linkEl?.matches?.('a[href*="/app/"]') ? live.linkEl : null) ||
        live.linkEl?.querySelector?.('a[href*="/app/"]') ||
        live.rowEl.querySelector('a[href*="/app/"], [data-test-id="conversation"]') ||
        live.linkEl ||
        live.rowEl;

      const wasHidden = live.rowEl.classList.contains('rgi-row-in-folder-hidden');
      if (wasHidden) {
        live.rowEl.classList.remove('rgi-row-in-folder-hidden');
        live.rowEl.classList.add('rgi-row-offscreen-click');
      }

      try {
        clickTarget.click();
      } finally {
        if (wasHidden) {
          setTimeout(() => {
            live.rowEl.classList.remove('rgi-row-offscreen-click');
            if (ctrl.settings.hideFolderedFromRecent && ctrl.store.state.items[item.key]) {
              live.rowEl.classList.add('rgi-row-in-folder-hidden');
            }
          }, 60);
        }
      }

      if (targetUrl) {
        setTimeout(() => {
          if (window.location.href === beforeHref) {
            window.location.assign(targetUrl);
          }
        }, 250);
      }
      return;
    }

    if (targetUrl) {
      window.location.assign(targetUrl);
    } else {
      showToast(
        'Unable to locate this conversation. Click "Load more" in Recent or remove it from the folder.',
        'info'
      );
    }
  }

  root.folders = Object.assign(root.folders || {}, { openFiledConversation });
})();
```

### File: src/features/folders/new-chat.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { waitFor, sleep, canonicalKey, showToast } = root.dom;
  const sel = root.selectors;
  const {
    PENDING_MAX_AGE_MS,
    MAX_KNOWN_KEYS,
    scrubLegacyPendingKey,
    loadPendingChat,
    savePendingChat,
    buildPendingChatPill,
  } = root.folders;

  class FolderNewChatManager {
    constructor(controller) {
      this.ctrl = controller;
      this.pending = null;
      this.watcherTimer = null;
      this.pillEl = null;

      this._onClickExistingRecent = this._onClickExistingRecent.bind(this);
    }

    get store() {
      return this.ctrl.store;
    }

    get activeFolderId() {
      return this.pending ? this.pending.folderId : null;
    }

    async init() {
      document.addEventListener('click', this._onClickExistingRecent, true);
      scrubLegacyPendingKey();

      if (!this.ctrl.isEnabled()) return;

      const restored = await loadPendingChat(this.store);
      if (restored) {
        this.pending = restored;
        this._startWatcher();
        this.renderPill();
        const effective = this.store.getEffectiveInstructions(restored.folderId);
        if (effective.text && !restored.instructionsApplied) {
          this.applyInstructionsWhenReady(restored.folderId);
        }
      }
    }

    async _setPending(pending) {
      this.pending = pending;
      await savePendingChat(pending);
    }

    async startInFolder(folderId) {
      const folder = this.store.getFolderById(folderId);
      if (!folder) return;

      const knownKeys = new Set(Object.keys(this.store.state.items));
      const allLive = sel.getConversations({ excludePinned: false, includeHiddenByFolders: true });
      for (const c of allLive) {
        const k = canonicalKey(c.id);
        if (k) knownKeys.add(k);
      }

      const curInfo = sel.getCurrentConversationInfo();
      if (curInfo) {
        const k = canonicalKey(curInfo.id);
        if (k) knownKeys.add(k);
      }

      await this._setPending({
        accountKey: this.store.accountKey,
        folderId: folder.id,
        startedAt: Date.now(),
        knownKeys: Array.from(knownKeys).slice(0, MAX_KNOWN_KEYS),
        instructionsApplied: false,
      });
      this._startWatcher();
      this.ctrl.renderSection();
      this.renderPill();

      if (curInfo) {
        const newChatBtn = sel.findNewChatButton();
        if (newChatBtn) {
          newChatBtn.click();
        } else {
          window.location.assign(`${sel.getAccountPrefix()}/app`);
          return;
        }
      }

      const effective = this.store.getEffectiveInstructions(folder.id);
      if (effective.text) {
        this.applyInstructionsWhenReady(folder.id);
      } else {
        showToast(
          `New chat will be saved to "${this.store.getFolderPathLabel(folder.id)}".`,
          'info',
          3200
        );
      }
    }

    async applyInstructionsWhenReady(folderId, force = false) {
      const effective = this.store.getEffectiveInstructions(folderId);
      if (!effective.text) return;

      await waitFor(() => !sel.getCurrentConversationInfo() && sel.findPromptEditor(), {
        timeoutMs: 3500,
        intervalMs: 80,
      });

      const editor = sel.findPromptEditor();
      if (!editor) return;

      await sleep(120);
      const currentText = (editor.value !== undefined ? editor.value : editor.textContent || '').trim();
      if (!force && currentText.length > 0) return;

      const inserted = sel.insertTextIntoPromptEditor(editor, effective.text);
      if (inserted && this.pending && this.pending.folderId === folderId) {
        this.pending.instructionsApplied = true;
        await this._setPending(this.pending);
      }
    }

    _startWatcher() {
      if (this.watcherTimer !== null) return;
      this.watcherTimer = setInterval(() => {
        if (!this.pending) {
          this._stopWatcher();
          return;
        }
        if (Date.now() - this.pending.startedAt > PENDING_MAX_AGE_MS) {
          this.cancel();
          return;
        }
        this.checkCapture();
      }, 450);
    }

    _stopWatcher() {
      if (this.watcherTimer !== null) {
        clearInterval(this.watcherTimer);
        this.watcherTimer = null;
      }
    }

    cancel() {
      const hadState = Boolean(this.pending || this.watcherTimer || this.pillEl);
      this._stopWatcher();
      this.removePill();
      if (!hadState) return;
      this._setPending(null);
      this.ctrl.renderSection();
    }

    checkCapture() {
      if (!this.pending) return;
      const folder = this.store.getFolderById(this.pending.folderId);
      if (!folder) {
        this.cancel();
        return;
      }

      const currentInfo = sel.getCurrentConversationInfo();
      if (!currentInfo) return;

      const key = canonicalKey(currentInfo.id);
      if (!key) return;
      const known = new Set(this.pending.knownKeys || []);
      if (known.has(key)) {
        this.cancel();
        return;
      }

      const live = sel.findConversationById(currentInfo.id, { includeHiddenByFolders: true });
      const convObj = {
        key,
        id: currentInfo.id,
        rawId: currentInfo.rawId,
        title: live?.title || 'New conversation',
        url: currentInfo.url,
      };

      this.cancel();
      this.ctrl.assignConversationsToFolder([convObj], folder.id);
    }

    renderPill() {
      if (!this.ctrl.isEnabled() || !this.pending) {
        this.removePill();
        return;
      }
      const folder = this.store.getFolderById(this.pending.folderId);
      if (!folder) {
        this.cancel();
        return;
      }

      if (this.pillEl && this.pillEl.isConnected && this.pillEl.dataset.rgiFolderId === folder.id) {
        return;
      }

      this.removePill();
      this.pillEl = buildPendingChatPill(this.store, folder, {
        onInsertInstructions: () => this.applyInstructionsWhenReady(folder.id, true),
        onCancel: () => this.cancel(),
      });
      this.pillEl.dataset.rgiFolderId = folder.id;
      document.body.appendChild(this.pillEl);
    }

    removePill() {
      if (this.pillEl && this.pillEl.isConnected) {
        this.pillEl.remove();
      }
      this.pillEl = null;
    }

    _onClickExistingRecent(event) {
      if (!event.isTrusted || !this.pending) return;
      if (root.features?.bulkDelete?.selectionMode) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (target.closest('[data-rgi-owned="true"]')) return;
      if (target.closest('[data-test-id="conversation"], .conversation-items-container')) {
        this.cancel();
      }
    }
  }

  root.folders = Object.assign(root.folders || {}, { FolderNewChatManager });
})();
```

### File: src/features/folders/node-renderer.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon } = root.dom;
  const UI_ICONS = root.icons.UI;
  const { MAX_DEPTH, buildFolderBadge, buildFiledChatRow } = root.folders;

  function buildFolderRowActions(ctrl, folder, canAddSubfolder) {
    return el('div', { className: 'rgi-folder-actions' }, [
      el(
        'button',
        {
          className: 'rgi-icon-btn rgi-icon-btn-sm rgi-folder-action-btn',
          attrs: {
            type: 'button',
            title: `New chat in "${folder.name}"`,
            'aria-label': `New chat in ${folder.name}`,
          },
          events: {
            click: (e) => {
              e.stopPropagation();
              ctrl.startNewChatInFolder(folder.id);
            },
          },
        },
        [svgIcon(UI_ICONS.plus, 14)]
      ),
      canAddSubfolder
        ? el(
            'button',
            {
              className: 'rgi-icon-btn rgi-icon-btn-sm rgi-folder-action-btn',
              attrs: {
                type: 'button',
                title: `New subfolder in "${folder.name}"`,
                'aria-label': `New subfolder in ${folder.name}`,
              },
              events: {
                click: (e) => {
                  e.stopPropagation();
                  ctrl.openFolderEditorModal(null, folder.id);
                },
              },
            },
            [svgIcon(UI_ICONS.newFolder, 13)]
          )
        : null,
      el(
        'button',
        {
          className: 'rgi-icon-btn rgi-icon-btn-sm rgi-folder-action-btn',
          attrs: {
            type: 'button',
            title: `Edit "${folder.name}"`,
            'aria-label': `Edit ${folder.name}`,
          },
          events: {
            click: (e) => {
              e.stopPropagation();
              ctrl.openFolderEditorModal(folder);
            },
          },
        },
        [svgIcon(UI_ICONS.more, 14)]
      ),
    ]);
  }

  function buildFolderNode(ctrl, dragDrop, folder, depth, activeKey, inSelectionMode, isDeleting, onRender) {
    const store = ctrl.store;
    const sortMode = ctrl.settings.folderSortMode || 'manual';
    const childFolders = store.getChildFolders(folder.id, sortMode);
    const directItems = store.getDirectItemsInFolder(folder.id);
    const totalCount = store.getRecursiveItemCount(folder.id);
    const isPendingTarget = ctrl.newChat.activeFolderId === folder.id;
    const isSelected = inSelectionMode && ctrl.selectedFolderIds.has(folder.id);
    const hasOwnInstructions = Boolean(folder.instructions && folder.instructions.trim());
    const canAddSubfolder = depth < MAX_DEPTH;

    const nodeEl = el('div', {
      className: `rgi-folder-node rgi-folder-depth-${depth}${isPendingTarget ? ' rgi-folder-node-pending' : ''}`,
      dataset: { rgiOwned: 'true', rgiFolderId: folder.id },
    });

    const chevronBtn = el(
      'button',
      {
        className: 'rgi-icon-btn rgi-icon-btn-sm rgi-folder-chevron-btn',
        attrs: {
          type: 'button',
          title: folder.collapsed ? 'Expand folder' : 'Collapse folder',
          'aria-label': folder.collapsed ? `Expand ${folder.name}` : `Collapse ${folder.name}`,
        },
        events: {
          click: (e) => {
            e.stopPropagation();
            const liveFolder = store.getFolderById(folder.id);
            if (!liveFolder) return;
            liveFolder.collapsed = !liveFolder.collapsed;
            store.save({ sync: false });
            onRender();
          },
        },
      },
      [svgIcon(folder.collapsed ? UI_ICONS.chevronRight : UI_ICONS.chevronDown, 14)]
    );

    const selectCheckBtn = inSelectionMode
      ? el(
          'button',
          {
            className: `rgi-checkbox rgi-checkbox-sm${isSelected ? ' rgi-checked' : ''}`,
            attrs: {
              type: 'button',
              role: 'checkbox',
              'aria-checked': String(isSelected),
              'aria-label': `Select folder "${folder.name}"`,
              disabled: isDeleting,
            },
            events: {
              click: (e) => {
                e.stopPropagation();
                if (!isDeleting) ctrl.toggleFolderSelection(folder.id);
              },
            },
          },
          [svgIcon(UI_ICONS.check, 12)]
        )
      : null;

    const toggleRow = () => {
      if (inSelectionMode) {
        if (!isDeleting) ctrl.toggleFolderSelection(folder.id);
        return;
      }
      const liveFolder = store.getFolderById(folder.id);
      if (!liveFolder) return;
      liveFolder.collapsed = !liveFolder.collapsed;
      store.save({ sync: false });
      onRender();
    };

    const rowEl = el(
      'div',
      {
        className: `rgi-folder-row${depth === 0 ? ' rgi-folder-row-root' : ' rgi-folder-row-sub'}${
          isSelected ? ' rgi-folder-row-selected' : ''
        }${inSelectionMode ? ' rgi-folder-row-selecting' : ''}`,
        attrs: {
          role: 'button',
          tabindex: '0',
          draggable: inSelectionMode ? 'false' : 'true',
          'aria-expanded': String(!folder.collapsed),
          title: hasOwnInstructions ? `${folder.name} (has default instructions)` : folder.name,
        },
        dataset: { rgiOwned: 'true', rgiDragFolderId: folder.id },
        events: {
          click: toggleRow,
          keydown: (e) => {
            if (e.target !== e.currentTarget) return;
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              toggleRow();
            }
          },
        },
      },
      [
        chevronBtn,
        selectCheckBtn,
        buildFolderBadge(folder, depth, 'sm'),
        el('span', { className: 'rgi-folder-name', text: folder.name }),
        !inSelectionMode && hasOwnInstructions
          ? el(
              'span',
              {
                className: 'rgi-folder-inst-dot',
                attrs: { title: 'Has local default instructions', 'aria-hidden': 'true' },
              },
              [svgIcon(UI_ICONS.note, 11)]
            )
          : null,
        totalCount > 0 ? el('span', { className: 'rgi-pill-muted rgi-folder-count', text: String(totalCount) }) : null,
        !inSelectionMode ? buildFolderRowActions(ctrl, folder, canAddSubfolder) : null,
      ]
    );

    dragDrop.attachFolderRowDropTarget(rowEl, folder, inSelectionMode);
    nodeEl.appendChild(rowEl);

    if (!folder.collapsed) {
      const childrenWrap = el('div', { className: 'rgi-folder-children' });
      for (const sub of childFolders) {
        childrenWrap.appendChild(
          buildFolderNode(ctrl, dragDrop, sub, depth + 1, activeKey, inSelectionMode, isDeleting, onRender)
        );
      }
      for (const item of directItems) {
        childrenWrap.appendChild(buildFiledChatRow(ctrl, item, folder, activeKey, inSelectionMode));
      }
      if (childFolders.length === 0 && directItems.length === 0) {
        childrenWrap.appendChild(
          el('div', { className: 'rgi-folder-empty-hint', text: 'Drop chats here or click +' })
        );
      }
      nodeEl.appendChild(childrenWrap);
    }

    return nodeEl;
  }

  root.folders = Object.assign(root.folders || {}, { buildFolderNode });
})();
```

### File: src/features/folders/pending-pill.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon } = root.dom;
  const UI_ICONS = root.icons.UI;
  const { buildFolderBadge } = root.folders;

  function buildPendingChatPill(store, folder, { onInsertInstructions, onCancel }) {
    const effective = store.getEffectiveInstructions(folder.id);
    const depth = store.getFolderDepth(folder.id);

    return el(
      'div',
      {
        className: 'rgi-pending-pill',
        attrs: { role: 'status', 'aria-live': 'polite' },
        dataset: { rgiOwned: 'true' },
      },
      [
        buildFolderBadge(folder, depth, 'sm'),
        el('span', {
          className: 'rgi-pending-pill-text',
          text: `New chat → ${store.getFolderPathLabel(folder.id)}`,
        }),
        effective.text
          ? el(
              'button',
              {
                className: 'rgi-pending-pill-btn',
                attrs: {
                  type: 'button',
                  title: 'Insert local default instructions into the prompt',
                },
                events: { click: onInsertInstructions },
              },
              [svgIcon(UI_ICONS.note, 13), el('span', { text: 'Insert instructions' })]
            )
          : null,
        el(
          'button',
          {
            className: 'rgi-icon-btn rgi-pending-pill-close',
            attrs: {
              type: 'button',
              title: 'Cancel auto-filing for this chat',
              'aria-label': 'Cancel new chat in folder',
            },
            events: { click: onCancel },
          },
          [svgIcon(UI_ICONS.close, 14)]
        ),
      ]
    );
  }

  root.folders = Object.assign(root.folders || {}, { buildPendingChatPill });
})();
```

### File: src/features/folders/pending-storage.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { canonicalKey } = root.dom;

  const PENDING_STORAGE_KEY = root.schema.STORAGE_KEYS.PENDING_CHAT;
  const LEGACY_SESSION_KEY = 'rgi_pending_folder_v1';
  const TAB_SESSION_KEY = 'rgi_tab_session_id_v1';
  const PENDING_MAX_AGE_MS = 30 * 60 * 1000;
  const MAX_KNOWN_KEYS = 5000;

  function getTabSessionId() {
    try {
      let id = sessionStorage.getItem(TAB_SESSION_KEY);
      if (!id) {
        id = `tab_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
        sessionStorage.setItem(TAB_SESSION_KEY, id);
      }
      return id;
    } catch {
      return '';
    }
  }

  function scrubLegacyPendingKey() {
    try {
      sessionStorage.removeItem(LEGACY_SESSION_KEY);
    } catch {
      // Ignore restricted storage contexts
    }
  }

  async function loadPendingChat(store) {
    const api = root.extApi;
    if (!api || !api.storage || !api.storage.local) return null;
    try {
      const res = await api.storage.local.get(PENDING_STORAGE_KEY);
      const parsed = res ? res[PENDING_STORAGE_KEY] : null;
      if (!parsed || typeof parsed !== 'object') return null;

      const startedAt = Number(parsed.startedAt);
      const expired = !Number.isFinite(startedAt) || Date.now() - startedAt > PENDING_MAX_AGE_MS;
      if (expired) {
        await api.storage.local.remove(PENDING_STORAGE_KEY);
        return null;
      }
      if (parsed.accountKey !== store.accountKey) return null;
      const myTabId = getTabSessionId();
      if (myTabId && parsed.tabSessionId && parsed.tabSessionId !== myTabId) return null;

      const folderId = typeof parsed.folderId === 'string' ? parsed.folderId : '';
      if (!folderId || !store.getFolderById(folderId)) {
        await api.storage.local.remove(PENDING_STORAGE_KEY);
        return null;
      }

      const rawKeys = Array.isArray(parsed.knownKeys) ? parsed.knownKeys.slice(0, MAX_KNOWN_KEYS) : [];
      const knownKeys = rawKeys.map(canonicalKey).filter(Boolean);

      return {
        accountKey: store.accountKey,
        folderId,
        startedAt,
        knownKeys,
        instructionsApplied: Boolean(parsed.instructionsApplied),
        tabSessionId: parsed.tabSessionId || myTabId,
      };
    } catch {
      return null;
    }
  }

  async function savePendingChat(pending) {
    const api = root.extApi;
    if (!api || !api.storage || !api.storage.local) return;
    try {
      if (pending) {
        await api.storage.local.set({
          [PENDING_STORAGE_KEY]: { ...pending, tabSessionId: pending.tabSessionId || getTabSessionId() },
        });
      } else {
        await api.storage.local.remove(PENDING_STORAGE_KEY);
      }
    } catch {
      // Ignore storage write errors
    }
  }

  root.folders = Object.assign(root.folders || {}, {
    PENDING_MAX_AGE_MS,
    MAX_KNOWN_KEYS,
    scrubLegacyPendingKey,
    loadPendingChat,
    savePendingChat,
  });
})();
```

### File: src/features/folders/recent-sync.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, canonicalKey } = root.dom;
  const sel = root.selectors;

  // Synchronizes Recent sidebar rows with filed folders (hide filed chats or show pill badges, toggle drag)
  function syncRecentRowsWithFolders(ctrl, sidebar) {
    const store = ctrl.store;
    const all = sel.getConversations({
      excludePinned: false,
      includeHiddenByFolders: true,
      sidebarRoot: sidebar,
    });
    const inSelectionMode = Boolean(root.features?.bulkDelete?.selectionMode);
    const hideFiled = Boolean(ctrl.settings.hideFolderedFromRecent);
    let titlesUpdated = false;
    let shouldSync = false;

    for (const conv of all) {
      const key = canonicalKey(conv.id);
      const item = key ? store.state.items[key] : null;
      const folder = item ? store.getFolderById(item.folderId) : null;

      if (item && folder) {
        if (conv.title && conv.title !== 'Untitled conversation' && item.title !== conv.title) {
          item.title = conv.title;
          item.updatedAt = Date.now();
          titlesUpdated = true;
          shouldSync = true;
        }
        if (conv.url && item.url !== conv.url) {
          item.url = conv.url;
          titlesUpdated = true;
        }
      }

      if (folder && hideFiled) {
        conv.rowEl.classList.add('rgi-row-in-folder-hidden');
        const oldBadge = conv.rowEl.querySelector('.rgi-recent-folder-badge[data-rgi-owned="true"]');
        if (oldBadge) oldBadge.remove();
      } else {
        conv.rowEl.classList.remove('rgi-row-in-folder-hidden');
        let badge = conv.rowEl.querySelector('.rgi-recent-folder-badge[data-rgi-owned="true"]');
        if (folder && !hideFiled) {
          if (!badge) {
            badge = el('span', {
              className: 'rgi-recent-folder-badge',
              dataset: { rgiOwned: 'true' },
            });
            (conv.linkEl || conv.rowEl).appendChild(badge);
          }
          const pathLabel = store.getFolderPathLabel(folder.id);
          const badgeSig = `${folder.color}|${folder.name}|${pathLabel}`;
          if (badge.dataset.rgiBadgeSig !== badgeSig) {
            const frag = document.createDocumentFragment();
            frag.appendChild(
              el('span', { className: 'rgi-recent-folder-dot', style: { backgroundColor: folder.color } })
            );
            frag.appendChild(el('span', { className: 'rgi-recent-folder-badge-name', text: folder.name }));
            badge.setAttribute('title', `Folder: ${pathLabel}`);
            badge.replaceChildren(frag);
            badge.dataset.rgiBadgeSig = badgeSig;
          }
        } else if (badge) {
          badge.remove();
        }
      }

      if (!inSelectionMode && !conv.rowEl.classList.contains('rgi-row-in-folder-hidden')) {
        conv.rowEl.dataset.rgiDragConvId = conv.id;
        conv.rowEl.setAttribute('draggable', 'true');
      } else {
        delete conv.rowEl.dataset.rgiDragConvId;
        conv.rowEl.removeAttribute('draggable');
      }
    }

    if (titlesUpdated) store.save({ sync: shouldSync });
  }

  root.folders = Object.assign(root.folders || {}, { syncRecentRowsWithFolders });
})();
```

### File: src/features/folders/selection.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});

  const folderSelectionMethods = {
    getSelectedFolderIds() {
      const existing = new Set(this.store.state.folders.map((f) => f.id));
      for (const id of Array.from(this.selectedFolderIds)) {
        if (!existing.has(id)) this.selectedFolderIds.delete(id);
      }
      return Array.from(this.selectedFolderIds);
    },

    getSelectedFolders() {
      const ids = new Set(this.getSelectedFolderIds());
      return this.store
        .getFlattenedTree()
        .filter(({ folder }) => ids.has(folder.id))
        .map(({ folder, depth }) => ({ folder, depth }));
    },

    toggleFolderSelection(folderId) {
      if (!this.store.getFolderById(folderId)) return;
      if (this.selectedFolderIds.has(folderId)) {
        this.selectedFolderIds.delete(folderId);
      } else {
        this.selectedFolderIds.add(folderId);
      }
      this.renderSection();
      root.features?.bulkDelete?.renderToolbarContent?.();
    },

    selectAllFolders() {
      for (const f of this.store.state.folders) {
        this.selectedFolderIds.add(f.id);
      }
      this.renderSection();
      root.features?.bulkDelete?.renderToolbarContent?.();
    },

    clearFolderSelection() {
      if (this.selectedFolderIds.size === 0) return;
      this.selectedFolderIds.clear();
      this.renderSection();
      root.features?.bulkDelete?.renderToolbarContent?.();
    },
  };

  root.folders = Object.assign(root.folders || {}, { folderSelectionMethods });
})();
```

### File: src/features/folders/sidebar-mount.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon } = root.dom;
  const UI_ICONS = root.icons.UI;
  const sel = root.selectors;

  function ensureFoldersSectionMounted(sidebar, sectionEl, layout) {
    const anchor = sel.findVerticalSidebarAnchor(sidebar, { allowListFallback: true });
    if (!anchor) {
      if (sectionEl.isConnected) sectionEl.remove();
      return false;
    }

    let mount = null;
    if (layout === 'recent-folders-trash') {
      const trashSection = sidebar.querySelector('.rgi-trash-section[data-rgi-owned="true"]');
      const listContainer = sel.findConversationsListContainer(sidebar);
      const targetParent = anchor.parent;
      if (trashSection && trashSection.parentElement === targetParent) {
        mount = { parent: targetParent, beforeNode: trashSection };
      } else if (listContainer && listContainer.parentElement === targetParent) {
        mount = { parent: targetParent, beforeNode: listContainer.nextSibling };
      } else {
        mount = { parent: targetParent, beforeNode: null };
      }
    } else if (layout === 'folders-recent-trash') {
      mount = anchor;
    } else {
      const trashSection = sidebar.querySelector('.rgi-trash-section[data-rgi-owned="true"]');
      if (
        trashSection &&
        trashSection.parentElement === anchor.parent &&
        sidebar.contains(trashSection.parentElement) &&
        sel.isVerticalFlowContainer(trashSection.parentElement)
      ) {
        mount = { parent: trashSection.parentElement, beforeNode: trashSection };
      } else {
        mount = anchor;
      }
    }

    const alreadyInPlace =
      sectionEl.isConnected &&
      sectionEl.parentElement === mount.parent &&
      (mount.beforeNode
        ? sectionEl.nextElementSibling === mount.beforeNode
        : sectionEl === mount.parent.lastElementChild);

    if (!alreadyInPlace) {
      mount.parent.insertBefore(sectionEl, mount.beforeNode);
    }
    return true;
  }

  function buildFoldersSectionHeader(ctrl, st, dragDrop, inSelectionMode, isDeleting, onRender) {
    const headerEl = el('div', {
      className: 'rgi-folder-section-header',
      dataset: { rgiOwned: 'true' },
    });
    dragDrop.attachHeaderDropTarget(headerEl);

    const leftGroup = el('div', { className: 'rgi-folder-header-left' });

    if (inSelectionMode && st.folders.length > 0) {
      const selectedCount = ctrl.getSelectedFolderIds().length;
      const allSelected = selectedCount === st.folders.length;
      const someSelected = selectedCount > 0 && !allSelected;

      leftGroup.appendChild(
        el(
          'button',
          {
            className: `rgi-checkbox rgi-checkbox-sm${
              allSelected ? ' rgi-checked' : someSelected ? ' rgi-mixed' : ''
            }`,
            attrs: {
              type: 'button',
              role: 'checkbox',
              'aria-checked': allSelected ? 'true' : someSelected ? 'mixed' : 'false',
              'aria-label': allSelected ? 'Deselect all folders' : 'Select all folders',
              title: allSelected ? 'Deselect all folders' : 'Select all folders for bulk delete',
              disabled: isDeleting,
            },
            events: {
              click: (e) => {
                e.stopPropagation();
                if (allSelected) {
                  ctrl.clearFolderSelection();
                } else {
                  ctrl.selectAllFolders();
                }
              },
            },
          },
          [svgIcon(allSelected ? UI_ICONS.check : UI_ICONS.minus, 12)]
        )
      );
    }

    leftGroup.appendChild(
      el(
        'button',
        {
          className: 'rgi-folder-section-title-btn',
          attrs: { type: 'button', 'aria-expanded': String(!st.sectionCollapsed) },
          events: {
            click: () => {
              const liveState = ctrl.store.state;
              liveState.sectionCollapsed = !liveState.sectionCollapsed;
              ctrl.store.save({ sync: false });
              onRender();
            },
          },
        },
        [
          svgIcon(st.sectionCollapsed ? UI_ICONS.chevronRight : UI_ICONS.chevronDown, 14),
          el('span', { className: 'rgi-folder-section-label', text: 'Folders' }),
        ]
      )
    );

    headerEl.appendChild(leftGroup);

    if (!inSelectionMode) {
      const sortMode = ctrl.settings.folderSortMode || 'manual';
      const sortTitles = {
        manual: 'Folder order: Manual (click for A → Z)',
        'alpha-asc': 'Folder order: A → Z (click for Z → A)',
        'alpha-desc': 'Folder order: Z → A (click for Manual)',
      };
      const sortBtn =
        st.folders.length > 1
          ? el(
              'button',
              {
                className: `rgi-icon-btn rgi-icon-btn-sm rgi-folder-sort-btn${sortMode !== 'manual' ? ' rgi-active' : ''}`,
                attrs: {
                  type: 'button',
                  title: sortTitles[sortMode] || sortTitles.manual,
                  'aria-label': sortTitles[sortMode] || sortTitles.manual,
                },
                events: {
                  click: (e) => {
                    e.stopPropagation();
                    ctrl.cycleFolderSortMode();
                  },
                },
              },
              sortMode === 'manual'
                ? [svgIcon(UI_ICONS.sort, 13)]
                : [el('span', { text: sortMode === 'alpha-asc' ? 'A-Z' : 'Z-A' })]
            )
          : null;

      headerEl.appendChild(
        el('div', { className: 'rgi-folder-header-right' }, [
          sortBtn,
          el(
            'button',
            {
              className: 'rgi-icon-btn rgi-icon-btn-sm rgi-folder-header-add',
              attrs: { type: 'button', title: 'New folder', 'aria-label': 'Create new folder' },
              events: {
                click: (e) => {
                  e.stopPropagation();
                  ctrl.openFolderEditorModal(null, null);
                },
              },
            },
            [svgIcon(UI_ICONS.plus, 15)]
          ),
        ])
      );
    } else if (ctrl.getSelectedFolderIds().length > 0) {
      headerEl.appendChild(
        el('span', {
          className: 'rgi-count-pill',
          text: `${ctrl.getSelectedFolderIds().length}/${st.folders.length}`,
        })
      );
    }

    return headerEl;
  }

  root.folders = Object.assign(root.folders || {}, {
    ensureFoldersSectionMounted,
    buildFoldersSectionHeader,
  });
})();
```

### File: src/features/folders/store-hierarchy.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { canonicalKey } = root.dom;
  const { MAX_DEPTH } = root.schema;

  const storeHierarchyMethods = {
    getFolderById(folderId) {
      if (!folderId) return null;
      return this.state.folders.find((f) => f.id === folderId) || null;
    },

    getChildFolders(parentId = null, sortMode = 'manual') {
      const targetParent = parentId || null;
      const list = this.state.folders.filter((f) => (f.parentId || null) === targetParent);
      if (sortMode === 'alpha-asc') {
        return list.sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base', numeric: true }));
      }
      if (sortMode === 'alpha-desc') {
        return list.sort((a, b) => b.name.localeCompare(a.name, undefined, { sensitivity: 'base', numeric: true }));
      }
      return list.sort(
        (a, b) =>
          (Number(a.sortOrder) || 0) - (Number(b.sortOrder) || 0) ||
          (a.createdAt || 0) - (b.createdAt || 0) ||
          a.id.localeCompare(b.id)
      );
    },

    getFolderDepth(folderId) {
      let depth = 0;
      let cur = this.getFolderById(folderId);
      const seen = new Set();
      while (cur && cur.parentId && !seen.has(cur.id)) {
        seen.add(cur.id);
        depth += 1;
        cur = this.getFolderById(cur.parentId);
      }
      return depth;
    },

    getMaxSubtreeHeight(folderId) {
      const children = this.getChildFolders(folderId);
      if (children.length === 0) return 0;
      let maxChild = 0;
      for (const child of children) {
        const h = 1 + this.getMaxSubtreeHeight(child.id);
        if (h > maxChild) maxChild = h;
      }
      return maxChild;
    },

    isDescendant(candidateId, ancestorId) {
      if (!candidateId || !ancestorId) return false;
      if (candidateId === ancestorId) return true;
      let cur = this.getFolderById(candidateId);
      const seen = new Set();
      while (cur && cur.parentId && !seen.has(cur.id)) {
        seen.add(cur.id);
        if (cur.parentId === ancestorId) return true;
        cur = this.getFolderById(cur.parentId);
      }
      return false;
    },

    canMoveFolderUnder(folderId, newParentId) {
      const folder = this.getFolderById(folderId);
      if (!folder) return false;
      const normalizedParent = newParentId || null;
      if (normalizedParent === (folder.parentId || null)) return false;
      if (normalizedParent === null) return true;
      if (this.isDescendant(normalizedParent, folderId)) return false;
      const targetDepth = this.getFolderDepth(normalizedParent) + 1;
      return targetDepth + this.getMaxSubtreeHeight(folderId) <= MAX_DEPTH;
    },

    canReorderFolderRelativeTo(folderId, targetFolderId) {
      if (!folderId || !targetFolderId || folderId === targetFolderId) return false;
      const folder = this.getFolderById(folderId);
      const target = this.getFolderById(targetFolderId);
      if (!folder || !target) return false;
      const destParent = target.parentId || null;
      if (destParent === (folder.parentId || null)) return true;
      return this.canMoveFolderUnder(folderId, destParent);
    },

    getFolderPathLabel(folderId) {
      const parts = [];
      let cur = this.getFolderById(folderId);
      const seen = new Set();
      while (cur && !seen.has(cur.id)) {
        seen.add(cur.id);
        parts.unshift(cur.name);
        cur = this.getFolderById(cur.parentId);
      }
      return parts.join(' / ');
    },

    getEffectiveInstructions(folderId) {
      let cur = this.getFolderById(folderId);
      const seen = new Set();
      while (cur && !seen.has(cur.id)) {
        seen.add(cur.id);
        if (cur.instructions && cur.instructions.trim()) {
          return { text: cur.instructions.trim(), sourceFolder: cur };
        }
        cur = this.getFolderById(cur.parentId);
      }
      return { text: '', sourceFolder: null };
    },

    getDirectItemsInFolder(folderId) {
      return Object.values(this.state.items)
        .filter((item) => item.folderId === folderId)
        .sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0));
    },

    getRecursiveItemCount(folderId) {
      let total = this.getDirectItemsInFolder(folderId).length;
      for (const child of this.getChildFolders(folderId)) {
        total += this.getRecursiveItemCount(child.id);
      }
      return total;
    },

    getFlattenedTree(parentId = null, depth = 0, out = [], sortMode = 'manual') {
      for (const folder of this.getChildFolders(parentId, sortMode)) {
        out.push({ folder, depth });
        this.getFlattenedTree(folder.id, depth + 1, out, sortMode);
      }
      return out;
    },

    expandAncestors(folderId) {
      let cur = this.getFolderById(folderId);
      const seen = new Set();
      while (cur && !seen.has(cur.id)) {
        seen.add(cur.id);
        cur.collapsed = false;
        cur = this.getFolderById(cur.parentId);
      }
      this.state.sectionCollapsed = false;
    },

    getFolderInfoForConversation(convId) {
      const key = canonicalKey(convId);
      const item = key ? this.state.items[key] : null;
      if (!item || !item.folderId) return null;
      const folder = this.getFolderById(item.folderId);
      if (!folder) return null;
      return {
        folderId: folder.id,
        folderName: this.getFolderPathLabel(folder.id),
      };
    },

    getItemsInFolders(folderIds) {
      const idSet = new Set(folderIds);
      return Object.values(this.state.items)
        .filter((item) => idSet.has(item.folderId))
        .map((item) => ({
          ...item,
          originalFolderId: item.folderId,
          originalFolderName: this.getFolderPathLabel(item.folderId),
        }))
        .sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0));
    },
  };

  root.folders = Object.assign(root.folders || {}, { storeHierarchyMethods });
})();
```

### File: src/features/folders/store-mutations.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { canonicalKey, isSafeKey } = root.dom;
  const {
    FOLDER_COLORS,
    sanitizeHexColor,
    sanitizeBadgeStyle,
    sanitizeIconValue,
  } = root.icons;
  const { MAX_DEPTH } = root.schema;
  const sel = root.selectors;

  function generateFolderId() {
    return `fld_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  }

  const storeMutationMethods = {
    reorderFolder(folderId, targetFolderId, position = 'before') {
      if (!this.canReorderFolderRelativeTo(folderId, targetFolderId)) return false;
      const folder = this.getFolderById(folderId);
      const target = this.getFolderById(targetFolderId);
      if (!folder || !target) return false;

      const destParent = target.parentId || null;
      const siblings = this.getChildFolders(destParent, 'manual').filter((f) => f.id !== folder.id);
      const targetIdx = siblings.findIndex((f) => f.id === target.id);
      if (targetIdx === -1) return false;

      const insertIdx = position === 'after' ? targetIdx + 1 : targetIdx;
      siblings.splice(insertIdx, 0, folder);

      const now = Date.now();
      folder.parentId = destParent;
      siblings.forEach((f, idx) => {
        const nextOrder = idx * 10;
        if (f.sortOrder !== nextOrder || f.id === folder.id) {
          f.sortOrder = nextOrder;
          f.updatedAt = now;
        }
      });
      return true;
    },

    moveFolderStep(folderId, delta) {
      const folder = this.getFolderById(folderId);
      if (!folder) return false;
      const siblings = this.getChildFolders(folder.parentId || null, 'manual');
      const idx = siblings.findIndex((f) => f.id === folder.id);
      const nextIdx = idx + (delta < 0 ? -1 : 1);
      if (idx === -1 || nextIdx < 0 || nextIdx >= siblings.length) return false;

      siblings.splice(idx, 1);
      siblings.splice(nextIdx, 0, folder);

      const now = Date.now();
      siblings.forEach((f, i) => {
        const nextOrder = i * 10;
        if (f.sortOrder !== nextOrder) {
          f.sortOrder = nextOrder;
          f.updatedAt = now;
        }
      });
      return true;
    },

    upsertFolder(existingFolder, { name, icon, badgeStyle, color, instructions, parentId }) {
      const now = Date.now();
      const trimmedIcon = sanitizeIconValue(icon);
      const safeBadgeStyle = sanitizeBadgeStyle(badgeStyle, 'filled');
      const safeColor = sanitizeHexColor(color, FOLDER_COLORS[0].hex);
      const safeName = String(name || '').trim().slice(0, 60);
      const safeInst = String(instructions || '').slice(0, 4000);
      let savedFolder;

      if (existingFolder) {
        existingFolder.name = safeName;
        existingFolder.icon = trimmedIcon;
        existingFolder.badgeStyle = safeBadgeStyle;
        existingFolder.color = safeColor;
        existingFolder.instructions = safeInst;
        existingFolder.updatedAt = now;
        if (parentId !== (existingFolder.parentId || null) && this.canMoveFolderUnder(existingFolder.id, parentId)) {
          existingFolder.parentId = parentId;
        }
        savedFolder = existingFolder;
      } else {
        const siblings = this.getChildFolders(parentId || null, 'manual');
        const maxOrder = siblings.reduce((m, f) => Math.max(m, Number(f.sortOrder) || 0), -10);
        savedFolder = {
          id: generateFolderId(),
          parentId,
          name: safeName,
          icon: trimmedIcon,
          badgeStyle: safeBadgeStyle,
          color: safeColor,
          instructions: safeInst,
          collapsed: false,
          sortOrder: maxOrder + 10,
          createdAt: now,
          updatedAt: now,
        };
        this.state.folders.push(savedFolder);
      }

      delete this.state.tombstones.folders[savedFolder.id];
      if (savedFolder.parentId) this.expandAncestors(savedFolder.parentId);
      this.state.sectionCollapsed = false;
      return savedFolder;
    },

    restoreFolder(folderObj) {
      if (!folderObj || !folderObj.id || !isSafeKey(String(folderObj.id))) return false;
      if (this.getFolderById(folderObj.id)) return true;

      let parentId = folderObj.parentId || null;
      if (parentId) {
        const parentExists = Boolean(this.getFolderById(parentId));
        const depth = parentExists ? this.getFolderDepth(parentId) + 1 : 0;
        if (!parentExists || depth > MAX_DEPTH) parentId = null;
      }

      const now = Date.now();
      const id = String(folderObj.id);
      const siblings = this.getChildFolders(parentId, 'manual');
      const maxOrder = siblings.reduce((m, f) => Math.max(m, Number(f.sortOrder) || 0), -10);
      this.state.folders.push({
        id,
        parentId,
        name: String(folderObj.name || 'Folder').trim().slice(0, 60),
        icon: sanitizeIconValue(folderObj.icon || ''),
        badgeStyle: sanitizeBadgeStyle(folderObj.badgeStyle, 'filled'),
        color: sanitizeHexColor(folderObj.color, FOLDER_COLORS[0].hex),
        instructions: typeof folderObj.instructions === 'string' ? folderObj.instructions.slice(0, 4000) : '',
        collapsed: false,
        sortOrder: Number.isFinite(Number(folderObj.sortOrder)) ? Number(folderObj.sortOrder) : maxOrder + 10,
        createdAt: Number(folderObj.createdAt) || now,
        updatedAt: now,
      });
      delete this.state.tombstones.folders[id];
      this.state.sectionCollapsed = false;
      if (parentId) this.expandAncestors(parentId);
      return true;
    },

    assignConversations(conversations, folderId) {
      const folder = this.getFolderById(folderId);
      if (!folder || !Array.isArray(conversations) || conversations.length === 0) return 0;

      let count = 0;
      const now = Date.now();
      for (const conv of conversations) {
        const key = canonicalKey(conv.key || conv.id || conv.rawId);
        if (!key) continue;
        const rawId = String(conv.rawId || key).replace(/^c_/, '');
        this.state.items[key] = {
          key,
          id: conv.id || `href:${rawId}`,
          rawId,
          folderId: folder.id,
          title: (conv.title && conv.title.trim()) || 'Untitled conversation',
          url: sel.buildConversationUrl(rawId, this.accountKey),
          addedAt: now + count,
          updatedAt: now + count,
        };
        delete this.state.tombstones.items[key];
        count += 1;
      }
      if (count > 0) this.expandAncestors(folder.id);
      return count;
    },

    removeConversations(keysOrIds) {
      if (!Array.isArray(keysOrIds) || keysOrIds.length === 0) return 0;
      const now = Date.now();
      let removed = 0;
      for (const id of keysOrIds) {
        const key = canonicalKey(id);
        if (key && this.state.items[key]) {
          delete this.state.items[key];
          this.state.tombstones.items[key] = now;
          removed += 1;
        }
      }
      return removed;
    },

    deleteFolders(folderIds) {
      const toDelete = new Set(
        (Array.isArray(folderIds) ? folderIds : []).filter((id) => Boolean(this.getFolderById(id)))
      );
      if (toDelete.size === 0) {
        return { deletedFolders: 0, returnedChats: 0, promotedSubs: 0, deletedSnapshots: [], toDelete };
      }

      const now = Date.now();
      const deletedSnapshots = this.state.folders
        .filter((f) => toDelete.has(f.id))
        .map((f) => ({ ...f }));

      let promotedSubs = 0;
      for (const folder of this.state.folders) {
        if (toDelete.has(folder.id)) continue;
        if (folder.parentId && toDelete.has(folder.parentId)) {
          let ancestorId = folder.parentId;
          const seen = new Set();
          while (ancestorId && toDelete.has(ancestorId) && !seen.has(ancestorId)) {
            seen.add(ancestorId);
            ancestorId = this.getFolderById(ancestorId)?.parentId || null;
          }
          folder.parentId = ancestorId || null;
          folder.updatedAt = now;
          promotedSubs += 1;
        }
      }

      this.state.folders = this.state.folders.filter((f) => !toDelete.has(f.id));
      for (const id of toDelete) {
        this.state.tombstones.folders[id] = now;
      }

      let returnedChats = 0;
      for (const [key, item] of Object.entries(this.state.items)) {
        if (toDelete.has(item.folderId)) {
          delete this.state.items[key];
          this.state.tombstones.items[key] = now;
          returnedChats += 1;
        }
      }

      return {
        deletedFolders: toDelete.size,
        returnedChats,
        promotedSubs,
        deletedSnapshots,
        toDelete,
      };
    },
  };

  root.folders = Object.assign(root.folders || {}, { storeMutationMethods });
})();
```

### File: src/features/folders/store.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { createSafeMap, log } = root.dom;
  const { sanitizeIconValue } = root.icons;
  const {
    STORAGE_KEYS,
    MAX_DEPTH,
    emptyFolderAccount,
    sanitizeFolderAccount,
    sanitizeAccountsMap,
  } = root.schema;
  const sel = root.selectors;
  const { storeHierarchyMethods, storeMutationMethods } = root.folders;

  class FoldersStore {
    constructor() {
      this.allAccountsData = createSafeMap();
      this.revision = 0;
    }

    get accountKey() {
      return sel.getAccountKey();
    }

    get state() {
      const key = this.accountKey;
      if (!this.allAccountsData[key]) {
        this.allAccountsData[key] = emptyFolderAccount();
      }
      return this.allAccountsData[key];
    }

    async load() {
      const api = root.extApi;
      if (!api || !api.storage || !api.storage.local) {
        const init = createSafeMap();
        init[this.accountKey] = emptyFolderAccount();
        this.allAccountsData = init;
        return;
      }
      try {
        const res = await api.storage.local.get(STORAGE_KEYS.FOLDERS);
        const accounts = res?.[STORAGE_KEYS.FOLDERS]?.accounts;
        this.allAccountsData = sanitizeAccountsMap(accounts, sanitizeFolderAccount);
        this.revision += 1;
      } catch (err) {
        log('warn', 'Failed to load folders store:', err);
        this.allAccountsData = createSafeMap();
      }
    }

    async save(options = {}) {
      const { sync = true } = options;
      this.revision += 1;
      const api = root.extApi;
      if (!api || !api.storage || !api.storage.local) return;
      try {
        await api.storage.local.set({
          [STORAGE_KEYS.FOLDERS]: { accounts: this.allAccountsData },
        });
      } catch (err) {
        log('warn', 'Failed to save folders store:', err);
      }
      if (sync && root.syncEngine && typeof root.syncEngine.schedulePush === 'function') {
        root.syncEngine.schedulePush();
      }
    }

    listenToChanges(onChange) {
      const api = root.extApi;
      if (!api || !api.storage || !api.storage.onChanged) return;
      api.storage.onChanged.addListener((changes, areaName) => {
        if (areaName !== 'local') return;
        if (!Object.prototype.hasOwnProperty.call(changes, STORAGE_KEYS.FOLDERS)) return;
        const accounts = changes[STORAGE_KEYS.FOLDERS].newValue?.accounts;
        this.allAccountsData = sanitizeAccountsMap(accounts, sanitizeFolderAccount);
        this.revision += 1;
        if (typeof onChange === 'function') onChange();
      });
    }
  }

  Object.assign(FoldersStore.prototype, storeHierarchyMethods, storeMutationMethods);

  root.folders = Object.assign(root.folders || {}, {
    MAX_DEPTH,
    sanitizeIconValue,
    FoldersStore,
  });
})();
```

### File: src/features/folders/studio-controls.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon } = root.dom;
  const {
    UI: UI_ICONS,
    FOLDER_COLORS,
    BADGE_STYLES,
    QUICK_EMOJIS,
    VECTOR_ICONS,
    sanitizeIconValue,
  } = root.icons;

  // Builds the 16 curated circular color swatches + native custom color wheel inside a Material 3 panel
  function buildColorPicker({ initialColor, onChange }) {
    let selectedColor = initialColor;
    const swatchesWrap = el('div', {
      className: 'rgi-panel rgi-color-panel rgi-color-grid',
      attrs: { role: 'radiogroup', 'aria-label': 'Folder color' },
    });
    const swatchBtns = [];

    const customColorInput = el('input', {
      className: 'rgi-color-native-input',
      attrs: {
        type: 'color',
        value: selectedColor,
        title: 'Pick any custom color',
        'aria-label': 'Custom color',
      },
    });
    customColorInput.value = selectedColor;

    const customColorLabel = el(
      'label',
      { className: 'rgi-color-swatch rgi-color-custom-btn', attrs: { title: 'Custom color…' } },
      [svgIcon(UI_ICONS.pipette, 13), customColorInput]
    );

    const syncSelection = () => {
      let matchedPreset = false;
      for (const entry of swatchBtns) {
        const active = entry.hex.toLowerCase() === selectedColor.toLowerCase();
        if (active) matchedPreset = true;
        entry.btn.classList.toggle('rgi-selected', active);
        entry.btn.setAttribute('aria-checked', String(active));
      }
      customColorInput.value = selectedColor;
      customColorLabel.classList.toggle('rgi-selected', !matchedPreset);
      customColorLabel.style.background = matchedPreset ? '' : selectedColor;
      customColorLabel.style.color = matchedPreset ? '' : '#ffffff';
      onChange(selectedColor);
    };

    for (const c of FOLDER_COLORS) {
      const btn = el('button', {
        className: 'rgi-color-swatch',
        attrs: {
          type: 'button',
          role: 'radio',
          'aria-checked': 'false',
          'aria-label': c.name,
          title: c.name,
        },
        style: { backgroundColor: c.hex },
        events: {
          click: () => {
            selectedColor = c.hex;
            syncSelection();
          },
        },
      });
      swatchBtns.push({ hex: c.hex, btn });
      swatchesWrap.appendChild(btn);
    }

    customColorInput.addEventListener('input', () => {
      selectedColor = customColorInput.value;
      syncSelection();
    });
    swatchesWrap.appendChild(customColorLabel);
    syncSelection();

    return swatchesWrap;
  }

  // Builds the Icon & Badge Style Studio using shared Material 3 segmented pill controls
  function buildIconStudio({ initialIcon, initialStyle, onIconChange, onStyleChange }) {
    let selectedIcon = initialIcon || '';
    let selectedStyle = initialStyle || 'filled';
    let activeTab = selectedIcon && !selectedIcon.startsWith('svg:') ? 'emoji' : 'icons';

    const panelBody = el('div', { className: 'rgi-icon-panel-body' });
    const stylePillsWrap = el('div', { className: 'rgi-segmented' });
    const stylePillBtns = [];

    const customEmojiInput = el('input', {
      className: 'rgi-field-input rgi-emoji-custom-input',
      attrs: {
        type: 'text',
        placeholder: 'Or type any emoji / letter…',
        maxlength: '4',
      },
    });
    customEmojiInput.value = selectedIcon && !selectedIcon.startsWith('svg:') ? selectedIcon : '';

    const syncStylePills = () => {
      for (const p of stylePillBtns) {
        p.btn.classList.toggle('rgi-active', p.id === selectedStyle);
      }
    };

    for (const st of BADGE_STYLES) {
      const pill = el('button', {
        className: 'rgi-segmented-btn',
        text: st.label,
        attrs: { type: 'button' },
        events: {
          click: () => {
            selectedStyle = st.id;
            syncStylePills();
            onStyleChange(selectedStyle);
          },
        },
      });
      stylePillBtns.push({ id: st.id, btn: pill });
      stylePillsWrap.appendChild(pill);
    }

    const tabIconsBtn = el('button', {
      className: 'rgi-segmented-btn',
      text: 'Icons',
      attrs: { type: 'button' },
      events: {
        click: () => {
          activeTab = 'icons';
          renderPanel();
        },
      },
    });
    const tabEmojiBtn = el('button', {
      className: 'rgi-segmented-btn',
      text: 'Emojis',
      attrs: { type: 'button' },
      events: {
        click: () => {
          activeTab = 'emoji';
          renderPanel();
        },
      },
    });

    const renderPanel = () => {
      tabIconsBtn.classList.toggle('rgi-active', activeTab === 'icons');
      tabEmojiBtn.classList.toggle('rgi-active', activeTab === 'emoji');
      panelBody.textContent = '';

      const grid = el('div', { className: 'rgi-icon-grid' });
      if (activeTab === 'icons') {
        grid.appendChild(
          el('button', {
            className: `rgi-icon-choice rgi-icon-choice-auto${selectedIcon === '' ? ' rgi-selected' : ''}`,
            text: 'Aa',
            attrs: { type: 'button', title: 'Automatic initial', 'aria-label': 'Automatic initial' },
            events: {
              click: () => {
                selectedIcon = '';
                customEmojiInput.value = '';
                renderPanel();
                onIconChange(selectedIcon);
              },
            },
          })
        );

        for (const vi of VECTOR_ICONS) {
          const val = `svg:${vi.id}`;
          grid.appendChild(
            el(
              'button',
              {
                className: `rgi-icon-choice${selectedIcon === val ? ' rgi-selected' : ''}`,
                attrs: { type: 'button', title: vi.label, 'aria-label': vi.label },
                events: {
                  click: () => {
                    selectedIcon = val;
                    customEmojiInput.value = '';
                    renderPanel();
                    onIconChange(selectedIcon);
                  },
                },
              },
              [svgIcon(vi.path, 16)]
            )
          );
        }
        panelBody.appendChild(grid);
      } else {
        for (const emo of QUICK_EMOJIS) {
          grid.appendChild(
            el('button', {
              className: `rgi-icon-choice rgi-emoji-choice${selectedIcon === emo ? ' rgi-selected' : ''}`,
              text: emo,
              attrs: { type: 'button', title: emo },
              events: {
                click: () => {
                  selectedIcon = emo;
                  customEmojiInput.value = emo;
                  renderPanel();
                  onIconChange(selectedIcon);
                },
              },
            })
          );
        }
        panelBody.appendChild(grid);
        panelBody.appendChild(customEmojiInput);
      }
    };

    customEmojiInput.addEventListener('input', () => {
      selectedIcon = sanitizeIconValue(customEmojiInput.value);
      onIconChange(selectedIcon);
    });

    syncStylePills();
    renderPanel();

    return el('div', { className: 'rgi-panel rgi-icon-studio' }, [
      el('div', { className: 'rgi-icon-studio-head' }, [
        el('div', { className: 'rgi-segmented' }, [tabIconsBtn, tabEmojiBtn]),
        stylePillsWrap,
      ]),
      panelBody,
    ]);
  }

  root.folders = Object.assign(root.folders || {}, {
    buildColorPicker,
    buildIconStudio,
  });
})();
```

### File: src/features/folders/tree-view.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon, canonicalKey } = root.dom;
  const UI_ICONS = root.icons.UI;
  const sel = root.selectors;
  const {
    FoldersDragDrop,
    syncRecentRowsWithFolders,
    ensureFoldersSectionMounted,
    buildFoldersSectionHeader,
    buildFolderNode,
  } = root.folders;

  class FoldersTreeView {
    constructor(controller) {
      this.ctrl = controller;
      this.sectionEl = null;
      this._lastRenderSig = null;
      this.dragDrop = new FoldersDragDrop(controller);
    }

    get store() {
      return this.ctrl.store;
    }

    initDragListeners() {
      this.dragDrop.init();
    }

    teardown() {
      this._lastRenderSig = null;
      if (this.sectionEl && this.sectionEl.isConnected) {
        this.sectionEl.remove();
      }
      document.querySelectorAll('.rgi-row-in-folder-hidden').forEach((node) => {
        node.classList.remove('rgi-row-in-folder-hidden');
      });
      document.querySelectorAll('.rgi-recent-folder-badge[data-rgi-owned="true"]').forEach((node) => {
        node.remove();
      });
      document.querySelectorAll('[data-rgi-drag-conv-id]').forEach((node) => {
        delete node.dataset.rgiDragConvId;
        node.removeAttribute('draggable');
      });
    }

    syncRecentRows(sidebar) {
      syncRecentRowsWithFolders(this.ctrl, sidebar);
    }

    ensureMounted(sidebar) {
      if (!this.sectionEl) {
        this.sectionEl = el('section', {
          className: 'rgi-folders-section',
          attrs: { 'aria-label': 'Folders' },
          dataset: { rgiOwned: 'true' },
        });
      }
      const layout = this.ctrl.settings.sidebarLayout || 'folders-trash-recent';
      return ensureFoldersSectionMounted(sidebar, this.sectionEl, layout);
    }

    render() {
      if (!this.sectionEl) return;

      const st = this.store.state;
      const sortMode = this.ctrl.settings.folderSortMode || 'manual';
      const inSelectionMode = Boolean(root.features?.bulkDelete?.selectionMode);
      const isDeleting = Boolean(root.features?.bulkDelete?.isDeleting);
      const currentInfo = sel.getCurrentConversationInfo();
      const activeKey = currentInfo ? canonicalKey(currentInfo.id) : null;
      const selectedIdsKey = inSelectionMode ? this.ctrl.getSelectedFolderIds().slice().sort().join(',') : '';
      const isCardActive =
        (inSelectionMode && selectedIdsKey.length > 0) ||
        Boolean(this.ctrl.modalEl && this.ctrl.modalEl.isConnected);
      const foldersSig = st.folders
        .map((f) => `${f.id}:${f.parentId || ''}:${f.name}:${f.color}:${f.icon}:${f.badgeStyle}:${f.collapsed ? 1 : 0}:${f.sortOrder}:${f.updatedAt}`)
        .join(';');
      const itemsSig = Object.values(st.items)
        .map((it) => `${it.key}:${it.folderId}:${it.title}`)
        .join(';');
      const renderSig = [
        this.store.revision,
        st.sectionCollapsed ? '1' : '0',
        sortMode,
        inSelectionMode ? '1' : '0',
        isDeleting ? '1' : '0',
        activeKey || '',
        isCardActive ? '1' : '0',
        this.ctrl.newChat?.activeFolderId || '',
        selectedIdsKey,
        foldersSig,
        itemsSig,
      ].join('|');

      if (this.sectionEl.childElementCount > 0 && this._lastRenderSig === renderSig) {
        return;
      }

      const rootFolders = this.store.getChildFolders(null, sortMode);

      const card = el('div', {
        className: `rgi-panel rgi-folders-card${st.sectionCollapsed ? ' rgi-folders-collapsed' : ''}${
          isCardActive ? ' rgi-active' : ''
        }`,
      });
      card.appendChild(
        buildFoldersSectionHeader(this.ctrl, st, this.dragDrop, inSelectionMode, isDeleting, () => this.render())
      );

      if (!st.sectionCollapsed) {
        const body = el('div', { className: 'rgi-folder-tree' });
        if (rootFolders.length === 0) {
          body.appendChild(
            el(
              'button',
              {
                className: 'rgi-folder-empty-btn',
                attrs: { type: 'button' },
                events: { click: () => this.ctrl.openFolderEditorModal(null, null) },
              },
              [svgIcon(UI_ICONS.plus, 14), el('span', { text: 'New folder' })]
            )
          );
        } else {
          for (const folder of rootFolders) {
            body.appendChild(
              buildFolderNode(
                this.ctrl,
                this.dragDrop,
                folder,
                0,
                activeKey,
                inSelectionMode,
                isDeleting,
                () => this.render()
              )
            );
          }
        }
        card.appendChild(body);
      }

      this.sectionEl.replaceChildren(card);
      this._lastRenderSig = renderSig;
    }
  }

  root.folders = Object.assign(root.folders || {}, { FoldersTreeView });
})();
```

### File: src/features/fork-chat/controller.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { sleep, waitFor, showToast, log } = root.dom;
  const sel = root.selectors;

  const MAX_BRIEF_CHARS = 24000;
  const MAX_EXCHANGE_TURNS = 6;
  const PENDING_GH_TTL_MS = 5 * 60 * 1000;

  function truncateClean(text, limit) {
    const clean = String(text || '').trim();
    if (clean.length <= limit) return clean;
    return `${clean.slice(0, Math.max(0, limit - 24)).trim()}\n… [truncated]`;
  }

  function buildContinuationBrief({ title, url, folderPath, githubLink, turns }) {
    const lines = [
      '# Continued Conversation Context (Forked via Groupir)',
      '',
      `- **Previous chat:** ${title || 'Untitled conversation'}`,
    ];
    if (folderPath) lines.push(`- **Folder:** ${folderPath}`);
    if (githubLink?.repoUrl) {
      const branchNote = githubLink.branch ? ` (branch: \`${githubLink.branch}\`)` : '';
      lines.push(`- **Linked repository:** ${githubLink.repoUrl}${branchNote}`);
    }
    if (url) lines.push(`- **Source URL:** ${url}`);
    lines.push(`- **Original length:** ${turns.length} messages`);
    lines.push('');

    const firstUser = turns.find((t) => t.role === 'user');
    const recentSlice = turns.slice(-MAX_EXCHANGE_TURNS);
    const includeFirstSeparately = firstUser && !recentSlice.includes(firstUser);

    if (includeFirstSeparately) {
      lines.push('## Initial Goal');
      lines.push(truncateClean(firstUser.markdown, 2500));
      lines.push('');
    }

    lines.push('## Recent Context');
    let budget = MAX_BRIEF_CHARS - lines.join('\n').length - 400;
    const perTurnCap = Math.max(1200, Math.floor(budget / Math.max(1, recentSlice.length)));

    for (const turn of recentSlice) {
      const roleHeading = turn.role === 'user' ? '### User' : '### Gemini';
      const body = truncateClean(turn.markdown, perTurnCap);
      lines.push(roleHeading);
      lines.push(body);
      lines.push('');
      budget -= body.length + roleHeading.length + 4;
      if (budget <= 0) break;
    }

    lines.push('---');
    lines.push(
      'Please absorb this context and reply with a concise 2-line acknowledgment confirming you are ready to continue from where we left off.'
    );
    return lines.join('\n');
  }

  class ForkChatFeature {
    constructor() {
      this.mounted = false;
      this.isForking = false;
      this.pendingGithubLink = null;
      this._onKeyDown = this._onKeyDown.bind(this);
    }

    init() {
      if (this.mounted) return;
      this.mounted = true;
      document.addEventListener('keydown', this._onKeyDown, true);
      log('debug', 'ForkChatFeature initialized');
    }

    onRouteChange() {
      this._checkPendingGithubLink();
    }

    async _checkPendingGithubLink() {
      const pending = this.pendingGithubLink;
      if (!pending) return;
      if (Date.now() - pending.createdAt > PENDING_GH_TTL_MS) {
        this.pendingGithubLink = null;
        return;
      }
      const curInfo = sel.getCurrentConversationInfo();
      if (!curInfo || curInfo.id === pending.sourceConvId) return;
      this.pendingGithubLink = null;
      const ghStore = root.features?.githubRefresh?.store;
      if (ghStore && typeof ghStore.setChatLink === 'function') {
        ghStore.setChatLink(curInfo.id, {
          repoUrl: pending.repoUrl,
          branch: pending.branch || '',
        });
        await ghStore.save?.();
        root.features?.handoff?.scheduleSync?.();
        log('debug', 'Carried over GitHub repo link to forked chat:', curInfo.id);
      }
    }

    _onKeyDown(event) {
      if (!event.isTrusted) return;
      if (
        event.altKey &&
        event.shiftKey &&
        !event.ctrlKey &&
        !event.metaKey &&
        event.key.toLowerCase() === 'f'
      ) {
        const active = document.activeElement;
        const isTyping =
          active &&
          (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.isContentEditable);
        if (!isTyping && sel.isGeminiAppPage()) {
          event.preventDefault();
          this.forkCurrentChat();
        }
      }
    }

    async forkCurrentChat() {
      if (this.isForking || !sel.isGeminiAppPage()) return;
      const turns = sel.extractConversationTurns();
      if (turns.length === 0) {
        showToast('Open a Gemini conversation with at least one message to fork it.', 'info');
        return;
      }

      this.isForking = true;
      try {
        const curInfo = sel.getCurrentConversationInfo();
        const title = sel.getActiveChatTitle(turns);
        const foldersApi = root.features?.folders;
        const folder =
          curInfo && foldersApi?.isEnabled?.()
            ? foldersApi.getFolderInfoForConversation(curInfo.id)
            : null;
        const folderPath = folder ? foldersApi.getFolderPathLabel(folder.folderId) : '';
        const githubLink = root.features?.githubRefresh?.getLinkForCurrentChat?.() || null;

        const brief = buildContinuationBrief({
          title,
          url: window.location.href,
          folderPath,
          githubLink,
          turns,
        });

        if (githubLink?.repoUrl) {
          this.pendingGithubLink = {
            sourceConvId: curInfo ? curInfo.id : null,
            repoUrl: githubLink.repoUrl,
            branch: githubLink.branch || '',
            createdAt: Date.now(),
          };
        }

        if (folder && foldersApi?.startNewChatInFolder) {
          await foldersApi.startNewChatInFolder(folder.folderId);
        } else {
          const newChatBtn = sel.findNewChatButton();
          if (newChatBtn) {
            newChatBtn.click();
          } else {
            showToast('Could not locate Gemini "New chat" button.', 'error');
            return;
          }
        }

        const prevUrl = window.location.href;
        await waitFor(
          () => window.location.href !== prevUrl || sel.extractConversationTurns().length === 0,
          { timeoutMs: 3500, intervalMs: 120 }
        );
        await sleep(300);

        const filled = sel.fillPromptEditor(brief);
        if (filled) {
          const folderNote = folder ? ` in "${folder.folderName}"` : '';
          showToast(
            `Forked into a fresh chat${folderNote} — press Enter to continue.`,
            'success',
            4500
          );
        } else {
          showToast('New chat opened, but could not pre-fill the prompt box.', 'error');
        }
      } finally {
        this.isForking = false;
      }
    }
  }

  root.features = root.features || {};
  root.features.forkChat = new ForkChatFeature();
})();
```

### File: src/features/github-refresh/capture.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const sel = root.selectors;
  const { GITHUB_URL_RE, findGithubDialogElements } = root.githubImport;

  class GithubDialogCapture {
    constructor(controller) {
      this.ctrl = controller;
      this._onClick = this._onClick.bind(this);
      this._onKeyDown = this._onKeyDown.bind(this);
    }

    init() {
      document.addEventListener('click', this._onClick, true);
      document.addEventListener('keydown', this._onKeyDown, true);
    }

    _onKeyDown(event) {
      if (!event.isTrusted) return;
      if (event.key === 'Escape' && this.ctrl.isModalOpen()) {
        event.preventDefault();
        this.ctrl.closeModal();
        return;
      }
      if (event.key === 'Enter' && !this.ctrl.isRefreshing) {
        this._tryCapture(event.target);
      }
    }

    _onClick(event) {
      if (!event.isTrusted || this.ctrl.isRefreshing) return;
      this._tryCapture(event.target);
    }

    _tryCapture(target) {
      if (!(target instanceof Element) || sel.isOwnedByExtension(target)) return;
      const dlgParts = findGithubDialogElements();
      if (!dlgParts || !dlgParts.dialog.contains(target)) return;

      const clickedSubmit =
        target === dlgParts.submitBtn ||
        dlgParts.submitBtn.contains(target) ||
        target === dlgParts.urlInput ||
        target === dlgParts.branchInput;
      if (!clickedSubmit) return;

      const repoUrl = String(dlgParts.urlInput.value || '').trim();
      if (!GITHUB_URL_RE.test(repoUrl)) return;
      const branch = dlgParts.branchInput ? String(dlgParts.branchInput.value || '').trim() : '';

      this.ctrl.setLinkForCurrentChat({ repoUrl, branch });
    }
  }

  root.githubRefresh = Object.assign(root.githubRefresh || {}, { GithubDialogCapture });
})();
```

### File: src/features/github-refresh/codebase-import.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const api = root.extApi || (typeof browser !== 'undefined' ? browser : chrome);
  const { GITHUB_URL_RE, attachTextFileToPrompt } = root.githubImport;

  async function tryDirectCodebaseImport(link, { preferDiff = false } = {}) {
    if (!api?.runtime?.sendMessage) return { ok: false, reason: 'no_runtime' };
    const match = String(link?.repoUrl || '').match(GITHUB_URL_RE);
    if (!match) return { ok: false, reason: 'invalid_repo' };
    const owner = match[1];
    const repo = match[2].replace(/\.git$/i, '');

    const targets = preferDiff ? ['DIFF.md', 'CODEBASE.md'] : ['CODEBASE.md'];
    let resp = null;
    for (const targetFile of targets) {
      try {
        resp = await api.runtime.sendMessage({
          type: 'RGI_GITHUB_FETCH_CODEBASE',
          owner,
          repo,
          branch: link.branch || 'gemini',
          targetFile,
        });
      } catch {
        return { ok: false, reason: 'runtime_error' };
      }
      if (resp && resp.ok && resp.markdown) break;
      if (resp?.reason !== 'not_found') break;
    }

    if (!resp || !resp.ok || !resp.markdown) {
      return { ok: false, reason: resp?.reason || 'fetch_failed', error: resp?.error || '' };
    }

    const filename = resp.filename || 'CODEBASE.md';
    const attached = await attachTextFileToPrompt({
      filename,
      content: resp.markdown,
    });
    if (attached.ok) {
      return {
        ok: true,
        mode: 'attached',
        isDiff: filename === 'DIFF.md',
        filename,
        fileCount: attached.fileCount || 1,
        kb: Math.max(1, Math.round((resp.byteLength || 0) / 1024)),
      };
    }

    if (root.handoff?.downloadTextFile) {
      const parts =
        Array.isArray(attached.chunks) && attached.chunks.length
          ? attached.chunks
          : [{ filename, content: resp.markdown }];
      for (const part of parts) {
        root.handoff.downloadTextFile(part.filename, part.content);
      }
      return {
        ok: true,
        mode: 'downloaded',
        isDiff: filename === 'DIFF.md',
        filename,
        fileCount: parts.length,
        kb: Math.max(1, Math.round((resp.byteLength || 0) / 1024)),
      };
    }

    return { ok: false, reason: 'attach_failed', error: attached.error || '' };
  }

  root.githubRefresh = Object.assign(root.githubRefresh || {}, {
    tryDirectCodebaseImport,
  });
})();
```

### File: src/features/github-refresh/controller.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { canonicalKey, showToast, syncTheme, log } = root.dom;
  const sel = root.selectors;
  const { GITHUB_URL_RE, parseGithubRepoLabel, runNativeGithubImport } = root.githubImport;
  const {
    GithubLinksStore,
    GithubCommitWatcher,
    GithubDialogCapture,
    buildGithubLinkModal,
    tryDirectCodebaseImport,
  } = root.githubRefresh;

  class GithubRefreshFeature {
    constructor() {
      this.store = new GithubLinksStore();
      this.watcher = new GithubCommitWatcher(this);
      this.capture = new GithubDialogCapture(this);
      this.settings = { ...root.settings.DEFAULTS };
      this.mounted = false;
      this.isRefreshing = false;
      this.modalEl = null;
      this.refreshedChats = new Set();
    }

    async init(initialSettings = {}) {
      if (this.mounted) return;
      this.mounted = true;
      this.settings = { ...this.settings, ...initialSettings };
      await this.store.load();
      this.capture.init();
      this.watcher.init(this.settings.enableGithubAutoRefresh);
      log('debug', 'GithubRefreshFeature initialized');
    }

    updateSettings(nextSettings) {
      this.settings = { ...this.settings, ...nextSettings };
      this.watcher.setEnabled(this.settings.enableGithubAutoRefresh);
    }

    onRouteChange() {
      this.watcher.onRouteChange();
    }

    isModalOpen() {
      return Boolean(this.modalEl && this.modalEl.isConnected);
    }

    closeModal() {
      if (this.modalEl && this.modalEl.isConnected) {
        this.modalEl.remove();
      }
      this.modalEl = null;
      root.features?.handoff?.triggers?.syncFabVisibility?.();
    }

    _notifyUI() {
      root.features?.folders?.renderSection?.();
      root.features?.handoff?.triggers?.syncFabVisibility?.();
    }

    _getActiveContext() {
      const curInfo = sel.getCurrentConversationInfo();
      const convKey = curInfo ? canonicalKey(curInfo.id) : null;
      const foldersApi = root.features?.folders;
      const folderInfo =
        curInfo && foldersApi?.isEnabled?.()
          ? foldersApi.getFolderInfoForConversation(curInfo.id)
          : null;
      return { convKey, folderInfo, foldersStore: foldersApi?.store || null };
    }

    getLinkForCurrentChat() {
      const { convKey, folderInfo, foldersStore } = this._getActiveContext();
      return this.store.resolveForContext({
        convKey,
        folderId: folderInfo?.folderId || null,
        foldersStore,
      });
    }

    async setLinkForCurrentChat({ repoUrl, branch = '' }) {
      const cleanUrl = String(repoUrl || '').trim();
      if (!GITHUB_URL_RE.test(cleanUrl)) {
        return { ok: false, error: 'Invalid GitHub URL (https://github.com/owner/repo).' };
      }
      const { convKey, folderInfo } = this._getActiveContext();

      let saved = null;
      if (convKey) saved = this.store.setChatLink(convKey, { repoUrl: cleanUrl, branch });
      if (folderInfo?.folderId) {
        saved = this.store.setFolderLink(folderInfo.folderId, { repoUrl: cleanUrl, branch }) || saved;
      }
      await this.store.save();
      this._notifyUI();
      if (this.settings.enableGithubAutoRefresh) {
        this.watcher.scheduleQuickCheck();
      }
      return { ok: true, link: saved || this.getLinkForCurrentChat() };
    }

    async clearLinkForCurrentChat() {
      const { convKey, folderInfo } = this._getActiveContext();
      if (convKey) this.store.removeChatLink(convKey);
      if (folderInfo?.folderId) this.store.removeFolderLink(folderInfo.folderId);
      await this.store.save();
      this._notifyUI();
      return { ok: true, link: null };
    }

    async triggerAutoRefresh(link, shortSha = '') {
      await this._executeRefresh(link, {
        toastMessage: shortSha
          ? `New commit (${shortSha}) on "${link.label}" — refreshing…`
          : `New commit on "${link.label}" — refreshing…`,
      });
    }

    async _executeRefresh(link, { toastMessage = '', forceFull = false } = {}) {
      if (this.isRefreshing) return;
      this.isRefreshing = true;
      this._notifyUI();

      try {
        const { convKey } = this._getActiveContext();
        const preferDiff = Boolean(!forceFull && convKey && this.refreshedChats.has(convKey));
        showToast(toastMessage || `Refreshing GitHub repo "${link.label}"…`, 'info', 2500);
        const direct = await tryDirectCodebaseImport(link, { preferDiff });
        if (direct.ok) {
          if (convKey) this.refreshedChats.add(convKey);
          const partInfo =
            direct.fileCount > 1
              ? `${direct.fileCount} parts (${direct.kb} KB total)`
              : `"${direct.filename}" (${direct.kb} KB)`;
          const suffix = direct.isDiff
            ? 'Diff-Only update (Alt+Click for full snapshot).'
            : '100% readable by Gemini.';
          const msg =
            direct.mode === 'attached'
              ? `Attached ${partInfo} — ${suffix}`
              : `Downloaded ${partInfo} — drop into Gemini's prompt.`;
          showToast(msg, 'success', 4200);
          if (this.settings.enableGithubAutoRefresh) {
            this.watcher.scheduleQuickCheck();
          }
          return;
        }

        log('warn', 'CODEBASE.md direct import unavailable:', direct.reason, direct.error || '');
        if (direct.reason === 'permission_missing') {
          showToast(
            'Enable "Auto-refresh on push" in the Groupir popup to fetch CODEBASE.md without ZIP.',
            'info',
            5000
          );
          return;
        }
        if (direct.reason !== 'not_found') {
          showToast(
            `Could not fetch CODEBASE.md (${direct.reason}). Check repo URL or GitHub token.`,
            'error',
            4800
          );
          return;
        }

        const res = await runNativeGithubImport(link);
        if (res.ok) {
          showToast(`Refreshed GitHub repo "${res.label}".`, 'success', 3200);
          if (this.settings.enableGithubAutoRefresh) {
            this.watcher.scheduleQuickCheck();
          }
        } else {
          showToast(res.error || 'Could not refresh GitHub import.', 'error', 4600);
        }
      } finally {
        this.isRefreshing = false;
        this._notifyUI();
      }
    }

    async refreshForCurrentChat({ configure = false, forceFull = false } = {}) {
      if (!sel.isGeminiAppPage() || this.isRefreshing) return;
      const existing = this.getLinkForCurrentChat();
      if (existing && !configure) {
        await this._executeRefresh(existing, { forceFull });
        return;
      }

      const { folderInfo } = this._getActiveContext();
      syncTheme();
      this.closeModal();
      const { backdrop, focusInitial } = buildGithubLinkModal(this, {
        title: existing ? 'Edit GitHub link' : 'Link GitHub repository',
        subtitle: folderInfo
          ? `Linked to this chat & folder "${folderInfo.folderName}".`
          : '1-click refresh for Gemini\'s native GitHub code import.',
        existing,
        onSave: async ({ repoUrl, branch }) => {
          const res = await this.setLinkForCurrentChat({ repoUrl, branch });
          this.closeModal();
          const target = res.link || { repoUrl, branch, label: parseGithubRepoLabel(repoUrl) };
          await this._executeRefresh(target);
        },
        onUnlink: async () => {
          await this.clearLinkForCurrentChat();
          this.closeModal();
          showToast('Removed saved GitHub link.', 'info');
        },
      });
      this.modalEl = backdrop;
      document.body.appendChild(backdrop);
      root.features?.handoff?.triggers?.syncFabVisibility?.();
      focusInitial();
    }
  }

  root.features = root.features || {};
  root.features.githubRefresh = new GithubRefreshFeature();
})();
```

### File: src/features/github-refresh/modal.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon, createModalDialog, buildModalHeader } = root.dom;
  const UI_ICONS = root.icons.UI;
  const { GITHUB_URL_RE } = root.githubImport;

  function buildGithubLinkModal(ctrl, { title, subtitle, existing = null, onSave, onUnlink }) {
    const urlInput = el('input', {
      className: 'rgi-field-input',
      attrs: {
        type: 'url',
        placeholder: 'https://github.com/owner/repository',
        maxlength: '300',
        required: true,
      },
    });
    urlInput.value = existing ? existing.repoUrl : '';

    const branchInput = el('input', {
      className: 'rgi-field-input',
      attrs: {
        type: 'text',
        placeholder: 'Optional (e.g. main)',
        maxlength: '128',
      },
    });
    branchInput.value = existing ? existing.branch || '' : '';

    const errorMsg = el('div', { className: 'rgi-field-error' });

    const submit = () => {
      const repoUrl = urlInput.value.trim();
      if (!GITHUB_URL_RE.test(repoUrl)) {
        errorMsg.textContent = 'Enter a valid GitHub URL (https://github.com/owner/repo).';
        urlInput.focus();
        return;
      }
      onSave({ repoUrl, branch: branchInput.value.trim() });
    };

    const form = el(
      'form',
      {
        className: 'rgi-modal-form',
        events: {
          submit: (e) => {
            e.preventDefault();
            submit();
          },
        },
      },
      [
        el('label', { className: 'rgi-field' }, [
          el('span', { className: 'rgi-field-label', text: 'GitHub repository URL' }),
          urlInput,
          el('span', {
            className: 'rgi-field-hint',
            text: 'Stored locally. Clicking Refresh re-runs Gemini\'s native Import code flow with this repo.',
          }),
        ]),
        el('label', { className: 'rgi-field' }, [
          el('span', { className: 'rgi-field-label', text: 'Branch (optional)' }),
          branchInput,
        ]),
        errorMsg,
      ]
    );

    const leftActions = [];
    if (existing && typeof onUnlink === 'function') {
      leftActions.push(
        el(
          'button',
          {
            className: 'rgi-btn rgi-btn-danger-ghost',
            attrs: { type: 'button', title: 'Remove saved GitHub link' },
            events: { click: onUnlink },
          },
          [svgIcon(UI_ICONS.trash, 14), el('span', { text: 'Unlink' })]
        )
      );
    }

    const { backdrop } = createModalDialog({
      titleId: 'rgi-github-modal-title',
      dialogClass: 'rgi-modal-github',
      onClose: () => ctrl.closeModal(),
      children: [
        buildModalHeader({
          titleId: 'rgi-github-modal-title',
          title: title || 'Link GitHub repository',
          subtitle: subtitle || '1-click refresh for Gemini\'s native GitHub code import.',
          icon: UI_ICONS.refresh,
          badgeVariant: 'accent',
          onClose: () => ctrl.closeModal(),
        }),
        form,
        el('div', { className: 'rgi-modal-actions rgi-modal-actions-split' }, [
          el('div', { className: 'rgi-modal-actions-left' }, leftActions),
          el('div', { className: 'rgi-modal-actions-right' }, [
            el('button', {
              className: 'rgi-btn rgi-btn-secondary',
              text: 'Cancel',
              attrs: { type: 'button' },
              events: { click: () => ctrl.closeModal() },
            }),
            el(
              'button',
              {
                className: 'rgi-btn rgi-btn-primary',
                attrs: { type: 'button' },
                events: { click: submit },
              },
              [svgIcon(UI_ICONS.refresh, 14), el('span', { text: 'Save & Refresh' })]
            ),
          ]),
        ]),
      ],
    });

    return {
      backdrop,
      focusInitial: () => {
        urlInput.focus();
        urlInput.select();
      },
    };
  }

  root.githubRefresh = Object.assign(root.githubRefresh || {}, { buildGithubLinkModal });
})();
```

### File: src/features/github-refresh/store.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { canonicalKey, isSafeKey, createSafeMap, log } = root.dom;
  const { STORAGE_KEYS } = root.schema;
  const sel = root.selectors;
  const { GITHUB_URL_RE, parseGithubRepoLabel } = root.githubImport;

  const BRANCH_RE = /^[a-zA-Z0-9_./-]{1,128}$/;
  const SHA_RE = /^[a-fA-F0-9]{7,64}$/;
  const MAX_ENTRIES = 500;

  function sanitizeLinkEntry(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const repoUrl = String(raw.repoUrl || '').trim().slice(0, 300);
    if (!GITHUB_URL_RE.test(repoUrl)) return null;
    let rawBranch = String(raw.branch || '').trim().slice(0, 128);
    if (!rawBranch) {
      const treeMatch = repoUrl.match(/\/tree\/([a-zA-Z0-9_./-]{1,128})/i);
      if (treeMatch) rawBranch = treeMatch[1];
    }
    const branch = rawBranch && BRANCH_RE.test(rawBranch) ? rawBranch : '';
    const rawSha = String(raw.lastSha || '').trim();
    const lastSha = rawSha && SHA_RE.test(rawSha) ? rawSha : '';
    const lastEtag = typeof raw.lastEtag === 'string' ? raw.lastEtag.trim().slice(0, 128) : '';
    return {
      repoUrl,
      branch,
      label: parseGithubRepoLabel(repoUrl),
      lastSha,
      lastEtag,
      updatedAt: Number(raw.updatedAt) || Date.now(),
    };
  }

  function emptyAccountLinks() {
    return {
      folders: createSafeMap(),
      chats: createSafeMap(),
    };
  }

  function sanitizeAccountLinks(raw) {
    const out = emptyAccountLinks();
    if (!raw || typeof raw !== 'object') return out;

    if (raw.folders && typeof raw.folders === 'object') {
      let count = 0;
      for (const [k, v] of Object.entries(raw.folders)) {
        if (count >= MAX_ENTRIES) break;
        if (!isSafeKey(k)) continue;
        const clean = sanitizeLinkEntry(v);
        if (clean) {
          out.folders[k] = clean;
          count += 1;
        }
      }
    }

    if (raw.chats && typeof raw.chats === 'object') {
      let count = 0;
      for (const [k, v] of Object.entries(raw.chats)) {
        if (count >= MAX_ENTRIES) break;
        const key = canonicalKey(k);
        if (!key) continue;
        const clean = sanitizeLinkEntry(v);
        if (clean) {
          out.chats[key] = clean;
          count += 1;
        }
      }
    }

    return out;
  }

  class GithubLinksStore {
    constructor() {
      this.accounts = createSafeMap();
      this._listening = false;
    }

    get accountKey() {
      return sel.getAccountKey();
    }

    get state() {
      const key = this.accountKey;
      if (!this.accounts[key]) {
        this.accounts[key] = emptyAccountLinks();
      }
      return this.accounts[key];
    }

    _hydrateAccounts(rawAccounts) {
      const next = createSafeMap();
      if (rawAccounts && typeof rawAccounts === 'object') {
        for (const [rawKey, accVal] of Object.entries(rawAccounts)) {
          const accKey = rawKey === 'u/0' ? 'default' : rawKey;
          if (!isSafeKey(accKey)) continue;
          const clean = sanitizeAccountLinks(accVal);
          if (next[accKey]) {
            Object.assign(next[accKey].folders, clean.folders);
            Object.assign(next[accKey].chats, clean.chats);
          } else {
            next[accKey] = clean;
          }
        }
      }
      this.accounts = next;
    }

    async load() {
      const api = root.extApi;
      if (!api?.storage?.local) return;
      this.listenToChanges();
      try {
        const res = await api.storage.local.get(STORAGE_KEYS.GITHUB_LINKS);
        this._hydrateAccounts(res?.[STORAGE_KEYS.GITHUB_LINKS]?.accounts);
      } catch (err) {
        log('warn', 'Failed to load GitHub links store:', err);
      }
    }

    listenToChanges() {
      if (this._listening) return;
      const api = root.extApi;
      if (!api?.storage?.onChanged) return;
      this._listening = true;
      api.storage.onChanged.addListener((changes, areaName) => {
        if (areaName !== 'local' || !Object.prototype.hasOwnProperty.call(changes, STORAGE_KEYS.GITHUB_LINKS)) return;
        this._hydrateAccounts(changes[STORAGE_KEYS.GITHUB_LINKS].newValue?.accounts);
      });
    }

    async save() {
      const api = root.extApi;
      if (!api?.storage?.local) return;
      try {
        await api.storage.local.set({
          [STORAGE_KEYS.GITHUB_LINKS]: { accounts: this.accounts },
        });
        root.syncEngine?.schedulePush?.();
      } catch (err) {
        log('warn', 'Failed to save GitHub links store:', err);
      }
    }

    getFolderLink(folderId) {
      if (!folderId || !isSafeKey(folderId)) return null;
      return this.state.folders[folderId] || null;
    }

    getChatLink(convKey) {
      const key = canonicalKey(convKey);
      return key ? this.state.chats[key] || null : null;
    }

    setFolderLink(folderId, { repoUrl, branch = '' }) {
      if (!folderId || !isSafeKey(folderId)) return null;
      const clean = sanitizeLinkEntry({ repoUrl, branch, updatedAt: Date.now() });
      if (!clean) return null;
      this.state.folders[folderId] = clean;
      const tk = `${this.accountKey}:${folderId}`;
      root.sync?.mutateExtraTombstones?.(root.extApi, (t) => { delete t.ghFolders[tk]; });
      return clean;
    }

    removeFolderLink(folderId) {
      if (!folderId || !isSafeKey(folderId)) return;
      delete this.state.folders[folderId];
      const tk = `${this.accountKey}:${folderId}`;
      root.sync?.mutateExtraTombstones?.(root.extApi, (t, now) => { t.ghFolders[tk] = now; });
    }

    setChatLink(convKey, { repoUrl, branch = '' }) {
      const key = canonicalKey(convKey);
      if (!key) return null;
      const clean = sanitizeLinkEntry({ repoUrl, branch, updatedAt: Date.now() });
      if (!clean) return null;
      this.state.chats[key] = clean;
      const tk = `${this.accountKey}:${key}`;
      root.sync?.mutateExtraTombstones?.(root.extApi, (t) => { delete t.ghChats[tk]; });
      return clean;
    }

    removeChatLink(convKey) {
      const key = canonicalKey(convKey);
      if (!key) return;
      delete this.state.chats[key];
      const tk = `${this.accountKey}:${key}`;
      root.sync?.mutateExtraTombstones?.(root.extApi, (t, now) => { t.ghChats[tk] = now; });
    }

    resolveEffectiveFolderLink(folderId, foldersStore) {
      if (!folderId) return null;
      let curId = folderId;
      const seen = new Set();
      while (curId && !seen.has(curId)) {
        seen.add(curId);
        const found = this.getFolderLink(curId);
        if (found) return found;
        curId = foldersStore?.getFolderById?.(curId)?.parentId || null;
      }
      return null;
    }

    updateCommitState(repoUrl, branch, { sha = '', etag = '' }) {
      const targetUrl = String(repoUrl || '').trim();
      const targetBranch = String(branch || '').trim();
      let updated = false;

      const touch = (entry) => {
        if (!entry || entry.repoUrl !== targetUrl || (entry.branch || '') !== targetBranch) return;
        if (sha && SHA_RE.test(sha)) entry.lastSha = sha;
        if (typeof etag === 'string') entry.lastEtag = etag.slice(0, 128);
        entry.updatedAt = Date.now();
        updated = true;
      };

      for (const entry of Object.values(this.state.folders)) touch(entry);
      for (const entry of Object.values(this.state.chats)) touch(entry);
      return updated;
    }

    resolveForContext({ convKey = null, folderId = null, foldersStore = null } = {}) {
      if (convKey) {
        const direct = this.getChatLink(convKey);
        if (direct) return direct;
      }
      if (folderId) {
        return this.resolveEffectiveFolderLink(folderId, foldersStore);
      }
      return null;
    }
  }

  root.githubRefresh = Object.assign(root.githubRefresh || {}, {
    GithubLinksStore,
    sanitizeLinkEntry,
  });
})();
```

### File: src/features/github-refresh/watcher.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { showToast, log } = root.dom;
  const sel = root.selectors;
  const { GITHUB_URL_RE } = root.githubImport;

  const POLL_INTERVAL_MS = 45000;
  const FOCUS_DEBOUNCE_MS = 450;

  function splitOwnerRepo(repoUrl) {
    const m = String(repoUrl || '').trim().match(GITHUB_URL_RE);
    if (!m) return null;
    return { owner: m[1], repo: m[2].replace(/\.git$/i, '') };
  }

  class GithubCommitWatcher {
    constructor(controller) {
      this.ctrl = controller;
      this.enabled = false;
      this.intervalId = null;
      this.focusTimer = null;
      this.checking = false;
      this.warnedErrorKey = null;

      this._onVisibilityChange = this._onVisibilityChange.bind(this);
      this._onWindowFocus = this._onWindowFocus.bind(this);
    }

    init(enabled) {
      document.addEventListener('visibilitychange', this._onVisibilityChange);
      window.addEventListener('focus', this._onWindowFocus);
      this.setEnabled(enabled);
    }

    setEnabled(enabled) {
      const next = Boolean(enabled);
      if (this.enabled === next) return;
      this.enabled = next;
      this.warnedErrorKey = null;

      if (this.intervalId !== null) {
        clearInterval(this.intervalId);
        this.intervalId = null;
      }
      if (this.focusTimer !== null) {
        clearTimeout(this.focusTimer);
        this.focusTimer = null;
      }

      if (this.enabled) {
        this.intervalId = setInterval(() => {
          if (!document.hidden) this.checkNow();
        }, POLL_INTERVAL_MS);
        this.scheduleQuickCheck();
      }
    }

    onRouteChange() {
      if (this.enabled) this.scheduleQuickCheck();
    }

    _onVisibilityChange() {
      if (this.enabled && !document.hidden) {
        this.scheduleQuickCheck();
      }
    }

    _onWindowFocus() {
      if (this.enabled && !document.hidden) {
        this.scheduleQuickCheck();
      }
    }

    scheduleQuickCheck() {
      if (!this.enabled || this.focusTimer !== null) return;
      this.focusTimer = setTimeout(() => {
        this.focusTimer = null;
        this.checkNow();
      }, FOCUS_DEBOUNCE_MS);
    }

    async checkNow() {
      if (!this.enabled || this.checking || document.hidden) return;
      if (root.isBulkOperationActive || this.ctrl.isRefreshing || !sel.isGeminiAppPage()) return;

      const link = this.ctrl.getLinkForCurrentChat();
      if (!link) return;

      const parsed = splitOwnerRepo(link.repoUrl);
      const api = root.extApi;
      if (!parsed || !api?.runtime?.sendMessage) return;

      this.checking = true;
      try {
        const res = await api.runtime.sendMessage({
          type: 'RGI_GITHUB_CHECK_COMMIT',
          owner: parsed.owner,
          repo: parsed.repo,
          branch: link.branch || '',
          etag: link.lastEtag || '',
        });

        if (!res || !res.ok) {
          this._handleCheckError(res, link);
          return;
        }

        this.warnedErrorKey = null;
        if (res.unchanged) return;

        const prevSha = link.lastSha || '';
        const newSha = res.sha || '';
        if (!newSha) return;

        this.ctrl.store.updateCommitState(link.repoUrl, link.branch || '', {
          sha: newSha,
          etag: res.etag || '',
        });
        await this.ctrl.store.save();

        if (!prevSha) {
          log('debug', 'Recorded baseline GitHub commit:', link.label, newSha.slice(0, 7));
          return;
        }

        if (prevSha !== newSha) {
          const shortSha = newSha.slice(0, 7);
          log('debug', 'New GitHub commit detected:', link.label, shortSha);
          await this.ctrl.triggerAutoRefresh(link, shortSha);
        }
      } catch (err) {
        log('debug', 'GitHub commit check failed:', err);
      } finally {
        this.checking = false;
      }
    }

    _handleCheckError(res, link) {
      const reason = res?.reason || 'unknown';
      const errKey = `${link.label}:${reason}`;
      if (this.warnedErrorKey === errKey) return;
      this.warnedErrorKey = errKey;

      if (reason === 'not_found_or_private') {
        showToast(
          `GitHub Auto-Refresh: "${link.label}" is private or not found — add a read-only token in Groupir popup.`,
          'info',
          5200
        );
      } else if (reason === 'invalid_token') {
        showToast(
          'GitHub Auto-Refresh: your GitHub token was rejected (401). Update it in the Groupir popup.',
          'error',
          5200
        );
      } else if (reason === 'permission_missing') {
        log('debug', 'GitHub API host permission not granted yet.');
      }
    }
  }

  root.githubRefresh = Object.assign(root.githubRefresh || {}, { GithubCommitWatcher });
})();
```

### File: src/features/handoff/controller.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { hasExternalMutations, showToast, syncTheme, log } = root.dom;
  const sel = root.selectors;
  const { CONSOLIDATE_PROMPT, PATCH_PREPARE_PROMPT, buildHandoffModal, HandoffQuickTriggers } =
    root.handoff;

  class HandoffFeature {
    constructor() {
      this.mounted = false;
      this.modalEl = null;
      this.triggers = new HandoffQuickTriggers(this);
      this.observer = null;
      this.syncTimer = null;
      this._onKeyDown = this._onKeyDown.bind(this);
      this._onMutations = this._onMutations.bind(this);
    }

    init() {
      if (this.mounted) return;
      this.mounted = true;
      document.addEventListener('keydown', this._onKeyDown, true);
      this.observer = new MutationObserver(this._onMutations);
      if (document.body) {
        this.observer.observe(document.body, { childList: true, subtree: true });
      }
      this.syncUI();
      log('debug', 'HandoffFeature initialized');
    }

    isModalOpen() {
      return Boolean(this.modalEl && this.modalEl.isConnected);
    }

    closeModal() {
      if (this.modalEl && this.modalEl.isConnected) {
        this.modalEl.remove();
      }
      this.modalEl = null;
      this.triggers.syncFabVisibility();
    }

    onRouteChange() {
      this.scheduleSync();
    }

    scheduleSync() {
      if (!this.mounted || this.syncTimer) return;
      this.syncTimer = setTimeout(() => {
        this.syncTimer = null;
        this.syncUI();
      }, 180);
    }

    _onMutations(mutations) {
      if (root.isBulkOperationActive) return;
      if (hasExternalMutations(mutations, sel.isOwnedByExtension)) {
        this.scheduleSync();
      }
    }

    syncUI() {
      if (!sel.isGeminiAppPage()) return;
      syncTheme();
      this.triggers.syncAll();
    }

    _onKeyDown(event) {
      if (!event.isTrusted) return;
      if (event.key === 'Escape' && this.isModalOpen()) {
        event.preventDefault();
        this.closeModal();
        return;
      }

      if (
        event.altKey &&
        event.shiftKey &&
        !event.ctrlKey &&
        !event.metaKey &&
        event.key.toLowerCase() === 'h'
      ) {
        const active = document.activeElement;
        const isTyping =
          active &&
          (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.isContentEditable);
        if (!isTyping && sel.isGeminiAppPage()) {
          event.preventDefault();
          this.openModal();
        }
      }
    }

    openModal() {
      if (!sel.isGeminiAppPage()) return;
      syncTheme();

      const turns = sel.extractConversationTurns();
      if (turns.length === 0) {
        showToast('Open a Gemini conversation with at least one message first.', 'info');
        return;
      }

      const title = sel.getActiveChatTitle(turns);
      const curInfo = sel.getCurrentConversationInfo();
      const foldersApi = root.features?.folders;

      let folderPath = '';
      let folderInstructions = '';
      if (curInfo && foldersApi?.isEnabled?.()) {
        const folder = foldersApi.getFolderInfoForConversation(curInfo.id);
        if (folder) {
          folderPath = foldersApi.getFolderPathLabel(folder.folderId);
          const effective = foldersApi.store?.getEffectiveInstructions?.(folder.folderId);
          if (effective?.text) folderInstructions = effective.text;
        }
      }

      const githubLink = root.features?.githubRefresh?.getLinkForCurrentChat?.() || null;

      this.closeModal();
      const { backdrop, focusInitial } = buildHandoffModal(this, {
        title,
        url: window.location.href,
        folderPath,
        folderInstructions,
        turns,
        githubLink,
      });
      this.modalEl = backdrop;
      document.body.appendChild(backdrop);
      this.triggers.syncFabVisibility();
      focusInitial();
    }

    insertConsolidatePrompt() {
      this.closeModal();
      const ok = sel.fillPromptEditor(CONSOLIDATE_PROMPT);
      if (ok) {
        showToast(
          'Consolidation prompt inserted — send it, then open Send to Antigravity (Alt+Shift+H).',
          'info',
          4800
        );
      } else {
        showToast('Could not locate the Gemini prompt box.', 'error');
      }
    }

    insertPatchPrompt() {
      this.closeModal();
      const ok = sel.fillPromptEditor(PATCH_PREPARE_PROMPT);
      if (ok) {
        showToast(
          'Patch prompt inserted — send it, then export Code Patch (Alt+Shift+H).',
          'info',
          4800
        );
      } else {
        showToast('Could not locate the Gemini prompt box.', 'error');
      }
    }
  }

  root.features = root.features || {};
  root.features.handoff = new HandoffFeature();
})();
```

### File: src/features/handoff/markdown.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const MAX_IMPORT_BYTES = 256 * 1024; // 256 KB safety cap for Markdown files
  const MAX_INSTRUCTIONS_LEN = 4000;

  const CONSOLIDATE_PROMPT =
    'Please synthesize our final agreed plan/specification into one clean, self-contained Markdown brief ready for implementation. Keep only the final decisions, requirements, and code snippets — discard all earlier rejected drafts.';

  function slugify(str, fallback = 'untitled') {
    const clean = String(str || '')
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 48);
    return clean || fallback;
  }

  function estimateTokens(text) {
    const len = String(text || '').length;
    if (len === 0) return 0;
    return Math.max(1, Math.round(len / 4));
  }

  function formatByteSize(text) {
    const bytes = new TextEncoder().encode(String(text || '')).length;
    if (bytes < 1024) return `${bytes} B`;
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  function selectTurnsForScope(turns, scope, selectedIndices) {
    if (!Array.isArray(turns) || turns.length === 0) return [];

    if (scope === 'final') {
      for (let i = turns.length - 1; i >= 0; i -= 1) {
        if (turns[i].role === 'model') return [turns[i]];
      }
      return [turns[turns.length - 1]];
    }

    if (scope === 'last-exchange') {
      let lastModelIdx = -1;
      for (let i = turns.length - 1; i >= 0; i -= 1) {
        if (turns[i].role === 'model') {
          lastModelIdx = i;
          break;
        }
      }
      if (lastModelIdx === -1) return [turns[turns.length - 1]];
      if (lastModelIdx > 0 && turns[lastModelIdx - 1].role === 'user') {
        return [turns[lastModelIdx - 1], turns[lastModelIdx]];
      }
      return [turns[lastModelIdx]];
    }

    if (scope === 'pick') {
      const set = selectedIndices instanceof Set ? selectedIndices : new Set(selectedIndices || []);
      return turns.filter((t) => set.has(t.index));
    }

    return turns;
  }

  function buildHandoffMarkdown({
    title = 'Gemini conversation',
    url = '',
    folderPath = '',
    folderInstructions = '',
    turns = [],
    scope = 'final',
    selectedIndices = null,
    includeInstructions = true,
  }) {
    const chosen = selectTurnsForScope(turns, scope, selectedIndices);
    const lines = [`# Handoff: ${title}`, ''];

    const meta = [];
    if (folderPath) meta.push(`- **Folder**: ${folderPath}`);
    if (url && /^https:\/\/gemini\.google\.com\//i.test(url)) meta.push(`- **Source**: ${url}`);
    meta.push(`- **Exported**: ${new Date().toISOString().slice(0, 10)}`);
    lines.push(...meta, '');

    if (includeInstructions && folderInstructions && folderInstructions.trim()) {
      lines.push('## Context & Constraints', '', folderInstructions.trim(), '');
    }

    if (chosen.length === 0) {
      lines.push('_(No messages selected.)_');
      return lines.join('\n');
    }

    if (chosen.length === 1 && chosen[0].role === 'model') {
      lines.push('## Final Specification / Brief', '', chosen[0].markdown);
      return lines.join('\n').trim();
    }

    lines.push('## Selected Conversation Context', '');
    for (const turn of chosen) {
      const heading = turn.role === 'user' ? '### User' : '### Gemini';
      lines.push(heading, '', turn.markdown, '');
    }
    return lines.join('\n').trim();
  }

  function yamlEscape(str) {
    const clean = String(str || '').replace(/[\r\n]+/g, ' ').trim();
    if (!clean) return '""';
    return /[:#"'[\]{},&*?|>!%@`]/.test(clean) ? JSON.stringify(clean) : clean;
  }

  function buildRuleMarkdown({ folderName = 'Folder', folderPath = '', instructions = '' }) {
    const desc = `Rules exported from Groupir folder "${folderPath || folderName}"`;
    return [
      '---',
      `description: ${yamlEscape(desc)}`,
      '---',
      '',
      `# ${folderName}`,
      '',
      String(instructions || '').trim(),
      '',
    ].join('\n');
  }

  function buildSkillMarkdown({ folderName = 'Folder', folderPath = '', instructions = '' }) {
    const slug = slugify(folderName, 'groupir-skill');
    const desc = `Workflow instructions exported from Groupir folder "${folderPath || folderName}".`;
    return [
      '---',
      `name: ${slug}`,
      `description: ${yamlEscape(desc)}`,
      '---',
      '',
      `# ${folderName}`,
      '',
      String(instructions || '').trim(),
      '',
    ].join('\n');
  }

  // Safely parses a local Markdown Rule or SKILL.md file (strips optional YAML frontmatter)
  function parseMarkdownInstructionFile(rawText) {
    if (typeof rawText !== 'string' || !rawText.trim()) {
      return { ok: false, error: 'Selected Markdown file is empty.' };
    }
    const bytes = new TextEncoder().encode(rawText).length;
    if (bytes > MAX_IMPORT_BYTES) {
      return { ok: false, error: 'Markdown file exceeds the 256 KB safety limit.' };
    }

    let body = rawText.replace(/\r\n/g, '\n').trim();
    let name = '';

    const fmMatch = body.match(/^---\n([\s\S]*?)\n---\s*/);
    if (fmMatch) {
      const fmBlock = fmMatch[1];
      const nameMatch = fmBlock.match(/^name:\s*(.+)$/m);
      if (nameMatch) name = nameMatch[1].trim().replace(/^["']|["']$/g, '');
      body = body.slice(fmMatch[0].length).trim();
    }

    if (!body) {
      return { ok: false, error: 'No instruction text found after frontmatter.' };
    }

    const truncated = body.length > MAX_INSTRUCTIONS_LEN;
    return {
      ok: true,
      name,
      body: body.slice(0, MAX_INSTRUCTIONS_LEN).trim(),
      truncated,
    };
  }

  function downloadTextFile(filename, text, mimeType = 'text/markdown;charset=utf-8') {
    const blob = new Blob([text], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  root.handoff = Object.assign(root.handoff || {}, {
    CONSOLIDATE_PROMPT,
    slugify,
    estimateTokens,
    formatByteSize,
    selectTurnsForScope,
    buildHandoffMarkdown,
    buildRuleMarkdown,
    buildSkillMarkdown,
    parseMarkdownInstructionFile,
    downloadTextFile,
  });
})();
```

### File: src/features/handoff/modal.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon, showToast, createModalDialog, buildModalHeader } = root.dom;
  const UI_ICONS = root.icons.UI;
  const {
    slugify,
    estimateTokens,
    formatByteSize,
    buildHandoffMarkdown,
    buildPatchMarkdown,
    buildPatchFilename,
    downloadTextFile,
    copyToClipboard,
    buildHandoffModeRow,
    buildHandoffScopeControls,
  } = root.handoff;

  function buildHandoffModal(ctrl, { title, url, folderPath, folderInstructions, turns, githubLink = null }) {
    let includeInstructions = Boolean(folderInstructions && folderInstructions.trim());
    let exportMode = githubLink ? 'patch' : 'brief';

    const selectedIndices = new Set();
    let defaultIdx = turns.length - 1;
    for (let i = turns.length - 1; i >= 0; i -= 1) {
      if (turns[i].role === 'model') {
        defaultIdx = turns[i].index;
        break;
      }
    }
    if (defaultIdx >= 0) selectedIndices.add(defaultIdx);

    const statsPill = el('span', { className: 'rgi-pill-muted rgi-handoff-stats' });

    const previewArea = el('textarea', {
      className: 'rgi-field-textarea rgi-handoff-preview rgi-scroll-list',
      attrs: {
        rows: '9',
        spellcheck: 'false',
        'aria-label': 'Handoff Markdown preview',
      },
    });

    const updateStats = () => {
      const val = previewArea.value;
      statsPill.textContent = `~${estimateTokens(val)} tokens · ${formatByteSize(val)}`;
    };

    let currentScope = 'final';
    const rebuildPreview = () => {
      const payload = {
        title,
        url,
        folderPath,
        folderInstructions,
        turns,
        scope: currentScope,
        selectedIndices,
        includeInstructions,
        githubLink,
      };
      previewArea.value =
        exportMode === 'patch' ? buildPatchMarkdown(payload) : buildHandoffMarkdown(payload);
      updateStats();
    };

    const scopeControls = buildHandoffScopeControls({
      turns,
      initialScope: currentScope,
      selectedIndices,
      onChange: (nextScope) => {
        currentScope = nextScope;
        rebuildPreview();
      },
    });

    previewArea.addEventListener('input', updateStats);

    let instToggleRow = null;
    if (folderInstructions && folderInstructions.trim()) {
      const checkBtn = el(
        'button',
        {
          className: `rgi-checkbox rgi-checkbox-sm${includeInstructions ? ' rgi-checked' : ''}`,
          attrs: { type: 'button', role: 'checkbox', 'aria-checked': String(includeInstructions) },
        },
        [svgIcon(UI_ICONS.check, 12)]
      );
      const toggleInst = () => {
        includeInstructions = !includeInstructions;
        checkBtn.classList.toggle('rgi-checked', includeInstructions);
        checkBtn.setAttribute('aria-checked', String(includeInstructions));
        rebuildPreview();
      };
      instToggleRow = el(
        'div',
        {
          className: 'rgi-handoff-inst-toggle',
          attrs: { role: 'button', tabindex: '0' },
          events: {
            click: toggleInst,
            keydown: (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleInst();
              }
            },
          },
        },
        [
          checkBtn,
          el('span', {
            text: folderPath
              ? `Include folder instructions (${folderPath})`
              : 'Include folder instructions',
          }),
        ]
      );
    }

    const consolidateLabel = el('span', { text: 'Consolidate in Gemini' });
    const consolidateBtn = el(
      'button',
      {
        className: 'rgi-btn rgi-btn-secondary',
        attrs: { type: 'button' },
        events: {
          click: () => {
            if (exportMode === 'patch') {
              ctrl.insertPatchPrompt();
            } else {
              ctrl.insertConsolidatePrompt();
            }
          },
        },
      },
      [svgIcon(UI_ICONS.spark, 14), consolidateLabel]
    );

    const downloadLabel = el('span', { text: 'Download .md' });
    const downloadBtn = el(
      'button',
      {
        className: 'rgi-btn rgi-btn-secondary',
        attrs: { type: 'button', title: 'Download as Markdown (.md) file' },
        events: {
          click: () => {
            const filename =
              exportMode === 'patch'
                ? buildPatchFilename({ title, githubLink })
                : `handoff-${slugify(title, 'gemini-chat')}.md`;
            downloadTextFile(filename, previewArea.value);
            showToast(`Downloaded ${filename}.`, 'success');
          },
        },
      },
      [svgIcon(UI_ICONS.download, 15), downloadLabel]
    );

    const copyLabel = el('span', { text: 'Copy brief' });
    const copyBtn = el(
      'button',
      {
        className: 'rgi-btn rgi-btn-primary',
        attrs: { type: 'button' },
        events: {
          click: async () => {
            const ok = await copyToClipboard(previewArea.value);
            if (ok) {
              ctrl.closeModal();
              showToast(
                exportMode === 'patch'
                  ? 'Copied Antigravity code patch to clipboard.'
                  : 'Copied Antigravity handoff brief to clipboard.',
                'success'
              );
            } else {
              showToast('Clipboard blocked — use Download .md or copy from preview.', 'error');
            }
          },
        },
      },
      [svgIcon(UI_ICONS.copy, 15), copyLabel]
    );

    const previewLabel = el('span', { className: 'rgi-field-label' });
    const modeControls = buildHandoffModeRow({
      initialMode: exportMode,
      githubLink,
      onModeChange: (nextMode) => {
        exportMode = nextMode;
        const isPatch = exportMode === 'patch';
        consolidateLabel.textContent = isPatch ? 'Prepare Patch in Gemini' : 'Consolidate in Gemini';
        consolidateBtn.title = isPatch
          ? 'Pre-fill Gemini prompt to output a structured Antigravity Patch (summary, files, diffs)'
          : 'Pre-fill Gemini prompt to synthesize only final decisions before exporting';
        downloadLabel.textContent = isPatch ? 'Download patch .md' : 'Download .md';
        copyLabel.textContent = isPatch ? 'Copy patch' : 'Copy brief';
        previewLabel.textContent = isPatch
          ? 'Antigravity Patch Markdown (includes repo & base SHA frontmatter)'
          : 'Markdown brief (editable before export)';
        rebuildPreview();
      },
    });

    scopeControls.sync();
    modeControls.sync();

    const subtitle = folderPath
      ? `${title} · ${folderPath}`
      : `${title} · ${turns.length} message${turns.length === 1 ? '' : 's'}`;

    const { backdrop } = createModalDialog({
      titleId: 'rgi-handoff-modal-title',
      dialogClass: 'rgi-modal-handoff',
      onClose: () => ctrl.closeModal(),
      children: [
        buildModalHeader({
          titleId: 'rgi-handoff-modal-title',
          title: 'Send to Antigravity',
          subtitle,
          icon: UI_ICONS.spark,
          badgeVariant: 'accent',
          onClose: () => ctrl.closeModal(),
        }),
        modeControls.modeRow,
        el('div', { className: 'rgi-handoff-controls' }, [scopeControls.scopeBar, statsPill]),
        scopeControls.turnsPanel,
        instToggleRow,
        el('div', { className: 'rgi-field rgi-handoff-preview-field' }, [
          previewLabel,
          previewArea,
        ]),
        el('div', { className: 'rgi-modal-actions rgi-modal-actions-split' }, [
          el('div', { className: 'rgi-modal-actions-left' }, [consolidateBtn]),
          el('div', { className: 'rgi-modal-actions-right' }, [downloadBtn, copyBtn]),
        ]),
      ],
    });

    return {
      backdrop,
      focusInitial: () => copyBtn.focus(),
    };
  }

  root.handoff = Object.assign(root.handoff || {}, { buildHandoffModal });
})();
```

### File: src/features/handoff/patch-format.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { slugify, selectTurnsForScope } = root.handoff;

  const PATCH_PREPARE_PROMPT = [
    'Please synthesize ONLY our final agreed code changes into one clean, auditable Antigravity Patch in Markdown.',
    'Discard all earlier rejected drafts and follow this exact structure:',
    '',
    '## Summary & Rationale',
    '- Brief explanation of what changes and why.',
    '',
    '## Affected Files',
    '- List each repository-relative path (e.g. `src/path/to/file.js`).',
    '',
    '## Proposed Changes',
    '- For each file, provide either a unified `diff` block or a fenced code block headed by `### File: <relative/path>` with exact code.',
    '',
    '## Risks & Verification',
    '- Edge cases, security notes, and how to verify the change.',
  ].join('\n');

  function yamlQuote(str) {
    const clean = String(str || '').replace(/[\r\n]+/g, ' ').trim();
    if (!clean) return '""';
    return /[:#"'[\]{},&*?|>!%@`]/.test(clean) ? JSON.stringify(clean) : clean;
  }

  function formatTimestampSlug(date = new Date()) {
    const pad = (n) => String(n).padStart(2, '0');
    return [
      date.getUTCFullYear(),
      pad(date.getUTCMonth() + 1),
      pad(date.getUTCDate()),
      '-',
      pad(date.getUTCHours()),
      pad(date.getUTCMinutes()),
    ].join('');
  }

  function buildPatchFilename({ title = 'gemini-chat', githubLink = null } = {}) {
    const repoPart = githubLink?.label ? slugify(githubLink.label, 'repo') : slugify(title, 'gemini-chat');
    return `groupir-patch-${repoPart}-${formatTimestampSlug()}.md`;
  }

  function buildPatchMarkdown({
    title = 'Gemini conversation',
    url = '',
    folderPath = '',
    folderInstructions = '',
    turns = [],
    scope = 'final',
    selectedIndices = null,
    includeInstructions = true,
    githubLink = null,
  }) {
    const chosen = selectTurnsForScope(turns, scope, selectedIndices);
    const fm = [
      '---',
      'format: groupir-antigravity-patch',
      'schema_version: 1',
      'source: gemini-chat',
    ];

    if (githubLink?.label) fm.push(`repo: ${yamlQuote(githubLink.label)}`);
    if (githubLink?.repoUrl) fm.push(`repo_url: ${yamlQuote(githubLink.repoUrl)}`);
    if (githubLink?.branch) fm.push(`branch: ${yamlQuote(githubLink.branch)}`);
    if (githubLink?.lastSha) fm.push(`base_sha: ${yamlQuote(githubLink.lastSha)}`);
    if (folderPath) fm.push(`folder: ${yamlQuote(folderPath)}`);
    if (url && /^https:\/\/gemini\.google\.com\//i.test(url)) fm.push(`chat_url: ${yamlQuote(url)}`);
    fm.push(`exported_at: ${new Date().toISOString()}`);
    fm.push('---', '');

    const lines = [...fm, `# Antigravity Patch: ${title}`, ''];

    if (includeInstructions && folderInstructions && folderInstructions.trim()) {
      lines.push('## Folder Context & Constraints', '', folderInstructions.trim(), '');
    }

    if (chosen.length === 0) {
      lines.push('_(No messages selected.)_');
      return lines.join('\n');
    }

    if (chosen.length === 1 && chosen[0].role === 'model') {
      lines.push(chosen[0].markdown);
      return lines.join('\n').trim();
    }

    lines.push('## Selected Conversation Context', '');
    for (const turn of chosen) {
      const heading = turn.role === 'user' ? '### User' : '### Gemini';
      lines.push(heading, '', turn.markdown, '');
    }
    return lines.join('\n').trim();
  }

  root.handoff = Object.assign(root.handoff || {}, {
    PATCH_PREPARE_PROMPT,
    buildPatchFilename,
    buildPatchMarkdown,
  });
})();
```

### File: src/features/handoff/quick-triggers.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon, ensureBottomDock } = root.dom;
  const UI_ICONS = root.icons.UI;
  const sel = root.selectors;

  class HandoffQuickTriggers {
    constructor(controller) {
      this.ctrl = controller;
      this.dockEl = null;
      this.outlineBtnEl = null;
      this.githubBtnEl = null;
      this.antigravityBtnEl = null;
    }

    hasActiveConversation() {
      if (sel.getCurrentConversationInfo()) return true;
      return Boolean(
        document.querySelector(
          'user-query, model-response, [data-test-id="user-query"], [data-test-id="model-response"]'
        )
      );
    }

    syncFabVisibility() {
      if (!sel.isGeminiAppPage()) {
        if (this.dockEl && this.dockEl.isConnected) this.dockEl.remove();
        return;
      }

      const ghApi = root.features?.githubRefresh;
      const anyModalOpen = this.ctrl.isModalOpen() || Boolean(ghApi?.isModalOpen?.());
      const showDock = this.hasActiveConversation() && !anyModalOpen;

      if (!showDock) {
        if (this.dockEl && this.dockEl.isConnected) {
          this.dockEl.hidden = true;
        }
        return;
      }

      if (!this.dockEl) {
        const outlineApi = root.features?.outline;
        const forkApi = root.features?.forkChat;
        this.outlineBtnEl = outlineApi
          ? el(
              'button',
              {
                className: 'rgi-handoff-fab rgi-outline-fab',
                attrs: {
                  type: 'button',
                  title: 'Jump to Turn — chat outline (Alt+Shift+O)',
                  'aria-label': 'Jump to Turn chat outline',
                },
                events: { click: () => outlineApi.togglePopover() },
              },
              [svgIcon(UI_ICONS.checklist, 15)]
            )
          : null;

        this.forkBtnEl = forkApi
          ? el(
              'button',
              {
                className: 'rgi-handoff-fab rgi-outline-fab',
                attrs: {
                  type: 'button',
                  title: 'Fork / Continue in a fresh chat (Alt+Shift+F)',
                  'aria-label': 'Fork conversation into a new chat',
                },
                events: { click: () => forkApi.forkCurrentChat() },
              },
              [svgIcon(UI_ICONS.fork, 15)]
            )
          : null;

        this.githubBtnEl = ghApi
          ? el(
              'button',
              {
                className: 'rgi-handoff-fab rgi-github-fab',
                attrs: {
                  type: 'button',
                  title: 'Refresh GitHub repo (Shift+Click: edit · Alt+Click: full snapshot)',
                  'aria-label': 'Refresh GitHub repository in Gemini',
                },
                events: {
                  click: (e) => {
                    ghApi.refreshForCurrentChat({
                      configure: Boolean(e.shiftKey),
                      forceFull: Boolean(e.altKey),
                    });
                  },
                },
              },
              [
                svgIcon(UI_ICONS.refresh, 15),
                el('span', { className: 'rgi-handoff-fab-label', text: 'GitHub' }),
              ]
            )
          : null;

        this.antigravityBtnEl = el(
          'button',
          {
            className: 'rgi-handoff-fab',
            attrs: {
              type: 'button',
              title: 'Send this conversation to Antigravity (Alt+Shift+H)',
              'aria-label': 'Send this conversation to Antigravity',
            },
            events: { click: () => this.ctrl.openModal() },
          },
          [
            svgIcon(UI_ICONS.spark, 15),
            el('span', { className: 'rgi-handoff-fab-label', text: 'Antigravity' }),
          ]
        );

        const segSep = () => el('span', { className: 'rgi-seg-sep', attrs: { 'aria-hidden': 'true' } });
        const dockChildren = [];
        if (this.outlineBtnEl) dockChildren.push(this.outlineBtnEl);
        if (this.forkBtnEl) {
          if (dockChildren.length) dockChildren.push(segSep());
          dockChildren.push(this.forkBtnEl);
        }
        if (this.githubBtnEl) {
          if (dockChildren.length) dockChildren.push(segSep());
          dockChildren.push(this.githubBtnEl);
        }
        if (dockChildren.length) dockChildren.push(segSep());
        dockChildren.push(this.antigravityBtnEl);

        this.dockEl = el(
          'div',
          {
            className: 'rgi-fab-dock',
            dataset: { rgiOwned: 'true' },
          },
          dockChildren
        );
      }

      if (this.githubBtnEl && ghApi) {
        const link = ghApi.getLinkForCurrentChat();
        this.githubBtnEl.classList.toggle('rgi-linked', Boolean(link));
        this.githubBtnEl.classList.toggle('rgi-spinning', Boolean(ghApi.isRefreshing));
        this.githubBtnEl.disabled = Boolean(ghApi.isRefreshing);
        this.githubBtnEl.title = link
          ? `Refresh GitHub: ${link.label} (Shift+Click: edit · Alt+Click: full snapshot)`
          : 'Link & refresh GitHub repo in Gemini';
      }

      const host = ensureBottomDock()?.dock || document.body;
      if (host && this.dockEl.parentElement !== host) {
        host.appendChild(this.dockEl);
      }
      this.dockEl.hidden = false;
    }

    syncAll() {
      this.syncFabVisibility();
    }
  }

  root.handoff = Object.assign(root.handoff || {}, { HandoffQuickTriggers });
})();
```

### File: src/features/handoff/turn-picker.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon } = root.dom;
  const UI_ICONS = root.icons.UI;

  const SCOPES = [
    { id: 'final', label: 'Final response' },
    { id: 'last-exchange', label: 'Last exchange' },
    { id: 'pick', label: 'Pick turns' },
    { id: 'full', label: 'Full chat' },
  ];

  function buildHandoffScopeControls({ turns, initialScope = 'final', selectedIndices, onChange }) {
    let scope = initialScope;
    const scopeBtns = [];

    const scopeBar = el('div', {
      className: 'rgi-segmented rgi-handoff-scopes',
      attrs: { role: 'tablist', 'aria-label': 'Conversation scope' },
    });

    const turnsPanel = el('div', {
      className: 'rgi-panel rgi-scroll-list rgi-handoff-turns',
      attrs: { hidden: true },
    });

    const renderTurnsPicker = () => {
      turnsPanel.hidden = scope !== 'pick';
      if (scope !== 'pick') return;
      turnsPanel.textContent = '';

      for (const turn of turns) {
        const checked = selectedIndices.has(turn.index);
        const checkBox = el(
          'span',
          {
            className: `rgi-checkbox rgi-checkbox-sm${checked ? ' rgi-checked' : ''}`,
            attrs: { 'aria-hidden': 'true' },
          },
          [svgIcon(UI_ICONS.check, 12)]
        );

        const rowBtn = el(
          'button',
          {
            className: `rgi-handoff-turn-row${checked ? ' rgi-selected' : ''}`,
            attrs: { type: 'button', role: 'checkbox', 'aria-checked': String(checked) },
          },
          [
            checkBox,
            el('span', {
              className: `rgi-handoff-role rgi-handoff-role-${turn.role}`,
              text: turn.role === 'user' ? 'You' : 'Gemini',
            }),
            el('span', { className: 'rgi-handoff-turn-preview', text: turn.preview }),
          ]
        );

        rowBtn.addEventListener('click', () => {
          const next = !selectedIndices.has(turn.index);
          if (next) selectedIndices.add(turn.index);
          else selectedIndices.delete(turn.index);
          rowBtn.classList.toggle('rgi-selected', next);
          rowBtn.setAttribute('aria-checked', String(next));
          checkBox.classList.toggle('rgi-checked', next);
          onChange(scope);
        });

        turnsPanel.appendChild(rowBtn);
      }
    };

    const syncScopeTabs = () => {
      for (const entry of scopeBtns) {
        const active = entry.id === scope;
        entry.btn.classList.toggle('rgi-active', active);
        entry.btn.setAttribute('aria-selected', String(active));
      }
      renderTurnsPicker();
      onChange(scope);
    };

    for (const sc of SCOPES) {
      const btn = el('button', {
        className: 'rgi-segmented-btn',
        text: sc.label,
        attrs: { type: 'button', role: 'tab', 'aria-selected': 'false' },
        events: {
          click: () => {
            scope = sc.id;
            syncScopeTabs();
          },
        },
      });
      scopeBtns.push({ id: sc.id, btn });
      scopeBar.appendChild(btn);
    }

    return {
      scopeBar,
      turnsPanel,
      getScope: () => scope,
      sync: syncScopeTabs,
    };
  }

  async function copyToClipboard(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // Fallback below
      }
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {
      ok = false;
    }
    ta.remove();
    return ok;
  }

  function buildHandoffModeRow({ initialMode = 'brief', githubLink = null, onModeChange }) {
    let mode = initialMode;
    const modeBriefBtn = el('button', {
      className: 'rgi-segmented-btn',
      text: 'Brief',
      attrs: { type: 'button', role: 'tab', 'aria-selected': 'false' },
    });
    const modePatchBtn = el('button', {
      className: 'rgi-segmented-btn',
      text: 'Code Patch',
      attrs: { type: 'button', role: 'tab', 'aria-selected': 'false' },
    });

    const sync = () => {
      const isPatch = mode === 'patch';
      modeBriefBtn.classList.toggle('rgi-active', !isPatch);
      modeBriefBtn.setAttribute('aria-selected', String(!isPatch));
      modePatchBtn.classList.toggle('rgi-active', isPatch);
      modePatchBtn.setAttribute('aria-selected', String(isPatch));
      onModeChange(mode);
    };

    modeBriefBtn.addEventListener('click', () => {
      mode = 'brief';
      sync();
    });
    modePatchBtn.addEventListener('click', () => {
      mode = 'patch';
      sync();
    });

    const gitPill = githubLink?.label
      ? el('span', {
          className: 'rgi-pill-muted rgi-handoff-git-pill',
          text: [
            githubLink.label,
            githubLink.branch ? `@${githubLink.branch}` : '',
            githubLink.lastSha ? ` · ${githubLink.lastSha.slice(0, 7)}` : '',
          ].join(''),
          attrs: { title: 'Linked GitHub repository metadata included in Code Patch frontmatter' },
        })
      : null;

    const modeRow = el('div', { className: 'rgi-handoff-mode-row' }, [
      el(
        'div',
        {
          className: 'rgi-segmented',
          attrs: { role: 'tablist', 'aria-label': 'Export format' },
        },
        [modeBriefBtn, modePatchBtn]
      ),
      gitPill,
    ]);

    return { modeRow, sync, getMode: () => mode };
  }

  root.handoff = Object.assign(root.handoff || {}, {
    copyToClipboard,
    buildHandoffModeRow,
    buildHandoffScopeControls,
  });
})();
```

### File: src/features/layout-mode/controller.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, showToast, log } = root.dom;
  const sel = root.selectors;

  const WIDTH_MODES = ['standard', 'wide', 'full'];
  const WIDTH_LABELS = { standard: 'Standard', wide: 'Wide', full: 'Full width' };

  class LayoutModeFeature {
    constructor() {
      this.mounted = false;
      this.readingWidth = 'standard';
      this.zenMode = false;
      this.exitZenBtn = null;
      this._onKeyDown = this._onKeyDown.bind(this);
    }

    init(initialSettings = {}) {
      if (this.mounted) return;
      this.mounted = true;
      this.applySettings(initialSettings);
      document.addEventListener('keydown', this._onKeyDown, true);
      log('debug', 'LayoutModeFeature initialized');
    }

    applySettings(settings = {}) {
      this.readingWidth = WIDTH_MODES.includes(settings.readingWidth) ? settings.readingWidth : 'standard';
      this.zenMode = Boolean(settings.zenMode);
      this.syncDom();
    }

    onRouteChange() {
      this.syncDom();
    }

    syncDom() {
      const html = document.documentElement;
      if (!html) return;
      const onGemini = sel.isGeminiAppPage();
      html.classList.toggle('rgi-width-wide', onGemini && this.readingWidth === 'wide');
      html.classList.toggle('rgi-width-full', onGemini && this.readingWidth === 'full');
      html.classList.toggle('rgi-zen-mode', onGemini && this.zenMode);

      if (onGemini && this.zenMode) {
        if (!this.exitZenBtn) {
          this.exitZenBtn = el('button', {
            className: 'rgi-zen-exit-btn',
            text: 'Exit Zen (Alt+Shift+Z)',
            dataset: { rgiOwned: 'true' },
            attrs: { type: 'button', title: 'Exit Zen mode (Alt+Shift+Z)' },
            events: { click: () => this.toggleZenMode(false) },
          });
        }
        if (!this.exitZenBtn.isConnected && document.body) {
          document.body.appendChild(this.exitZenBtn);
        }
        this.exitZenBtn.hidden = false;
      } else if (this.exitZenBtn && this.exitZenBtn.isConnected) {
        this.exitZenBtn.hidden = true;
      }
    }

    async toggleZenMode(forceState) {
      const next = typeof forceState === 'boolean' ? forceState : !this.zenMode;
      this.zenMode = next;
      this.syncDom();
      await root.settings.save({ zenMode: next });
      showToast(next ? 'Zen mode enabled (Alt+Shift+Z to exit).' : 'Zen mode disabled.', 'info', 2400);
    }

    async cycleReadingWidth() {
      const idx = WIDTH_MODES.indexOf(this.readingWidth);
      const next = WIDTH_MODES[(idx + 1) % WIDTH_MODES.length];
      this.readingWidth = next;
      this.syncDom();
      await root.settings.save({ readingWidth: next });
      showToast(`Reading width: ${WIDTH_LABELS[next]}.`, 'info', 2200);
    }

    _onKeyDown(event) {
      if (!event.isTrusted) return;
      if (
        event.altKey &&
        event.shiftKey &&
        !event.ctrlKey &&
        !event.metaKey &&
        event.key.toLowerCase() === 'z'
      ) {
        const active = document.activeElement;
        const isTyping =
          active &&
          (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.isContentEditable);
        if (!isTyping && sel.isGeminiAppPage()) {
          event.preventDefault();
          this.toggleZenMode();
        }
      }
    }
  }

  root.features = root.features || {};
  root.features.layoutMode = new LayoutModeFeature();
})();
```

### File: src/features/outline/controller.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon, showToast, syncTheme, log } = root.dom;
  const sel = root.selectors;
  const UI_ICONS = root.icons.UI;

  class OutlineFeature {
    constructor() {
      this.mounted = false;
      this.popoverEl = null;
      this.previousFocus = null;
      this.highlightTimer = null;
      this._onKeyDown = this._onKeyDown.bind(this);
      this._onDocClick = this._onDocClick.bind(this);
    }

    init() {
      if (this.mounted) return;
      this.mounted = true;
      document.addEventListener('keydown', this._onKeyDown, true);
      document.addEventListener('click', this._onDocClick, true);
      log('debug', 'OutlineFeature initialized');
    }

    isOpen() {
      return Boolean(this.popoverEl && this.popoverEl.isConnected);
    }

    close() {
      const wasOpen = this.isOpen();
      if (wasOpen) {
        this.popoverEl.remove();
      }
      this.popoverEl = null;
      if (wasOpen && this.previousFocus && this.previousFocus.isConnected && typeof this.previousFocus.focus === 'function') {
        try {
          this.previousFocus.focus({ preventScroll: true });
        } catch {
          // Ignore focus restore error
        }
      }
      this.previousFocus = null;
    }

    onRouteChange() {
      this.close();
    }

    togglePopover() {
      if (this.isOpen()) {
        this.close();
      } else {
        this.openPopover();
      }
    }

    _jumpToElement(node) {
      if (!node || !node.isConnected) return;
      node.scrollIntoView({ behavior: 'smooth', block: 'center' });
      node.classList.add('rgi-turn-highlight');
      if (this.highlightTimer) clearTimeout(this.highlightTimer);
      this.highlightTimer = setTimeout(() => {
        if (node.isConnected) node.classList.remove('rgi-turn-highlight');
      }, 1500);
    }

    openPopover() {
      if (!sel.isGeminiAppPage()) return;
      syncTheme();

      const turns = sel.extractConversationTurns().filter((t) => t.role === 'user');
      if (turns.length === 0) {
        showToast('No user messages found in the active chat.', 'info');
        return;
      }

      this.close();
      this.previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;

      const list = el('div', { className: 'rgi-outline-list rgi-scroll-list' });
      turns.forEach((turn, idx) => {
        list.appendChild(
          el(
            'button',
            {
              className: 'rgi-outline-row',
              attrs: { type: 'button', title: turn.preview },
              events: {
                click: () => {
                  this._jumpToElement(turn.element);
                  this.close();
                },
              },
            },
            [
              el('span', { className: 'rgi-outline-num', text: String(idx + 1) }),
              el('span', { className: 'rgi-outline-text', text: turn.preview }),
            ]
          )
        );
      });

      this.popoverEl = el(
        'section',
        {
          className: 'rgi-panel rgi-outline-popover',
          dataset: { rgiOwned: 'true' },
          attrs: { role: 'dialog', 'aria-label': 'Jump to Turn' },
        },
        [
          el('div', { className: 'rgi-outline-head' }, [
            el('span', { className: 'rgi-outline-title', text: `Jump to Turn (${turns.length})` }),
            el(
              'button',
              {
                className: 'rgi-icon-btn rgi-icon-btn-sm',
                attrs: { type: 'button', 'aria-label': 'Close outline' },
                events: { click: () => this.close() },
              },
              [svgIcon(UI_ICONS.close, 14)]
            ),
          ]),
          list,
          el('div', { className: 'rgi-outline-foot', text: 'Shortcut: Alt+Shift+O' }),
        ]
      );

      document.body.appendChild(this.popoverEl);
      const firstRow = list.querySelector('.rgi-outline-row');
      if (firstRow) firstRow.focus({ preventScroll: true });
    }

    _onDocClick(event) {
      if (!this.isOpen()) return;
      const target = event.target;
      if (target instanceof Node && this.popoverEl.contains(target)) return;
      if (target instanceof Element && target.closest('.rgi-outline-fab')) return;
      this.close();
    }

    _onKeyDown(event) {
      if (!event.isTrusted) return;
      if (event.key === 'Escape' && this.isOpen()) {
        event.preventDefault();
        event.stopImmediatePropagation();
        this.close();
        return;
      }
      if (
        event.altKey &&
        event.shiftKey &&
        !event.ctrlKey &&
        !event.metaKey &&
        event.key.toLowerCase() === 'o'
      ) {
        const active = document.activeElement;
        const isTyping =
          active &&
          (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.isContentEditable);
        if (!isTyping && sel.isGeminiAppPage()) {
          event.preventDefault();
          this.togglePopover();
        }
      }
    }
  }

  root.features = root.features || {};
  root.features.outline = new OutlineFeature();
})();
```

### File: src/features/palette/controller.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { syncTheme, log } = root.dom;
  const sel = root.selectors;
  const { buildPaletteModal } = root.palette;

  class PaletteFeature {
    constructor() {
      this.mounted = false;
      this.modalEl = null;
      this._onKeyDown = this._onKeyDown.bind(this);
    }

    init() {
      if (this.mounted) return;
      this.mounted = true;
      document.addEventListener('keydown', this._onKeyDown, true);
      log('debug', 'PaletteFeature initialized');
    }

    isOpen() {
      return Boolean(this.modalEl && this.modalEl.isConnected);
    }

    close() {
      if (this.modalEl && this.modalEl.isConnected) {
        this.modalEl.remove();
      }
      this.modalEl = null;
    }

    open() {
      if (!sel.isGeminiAppPage()) return;
      syncTheme();
      this.close();
      const { backdrop, focusInitial } = buildPaletteModal(this);
      this.modalEl = backdrop;
      document.body.appendChild(backdrop);
      focusInitial();
    }

    toggle() {
      if (this.isOpen()) this.close();
      else this.open();
    }

    _onKeyDown(event) {
      if (!event.isTrusted) return;
      if (event.key === 'Escape' && this.isOpen()) {
        event.preventDefault();
        this.close();
        return;
      }

      if (
        event.altKey &&
        event.shiftKey &&
        !event.ctrlKey &&
        !event.metaKey &&
        event.key.toLowerCase() === 'k'
      ) {
        if (sel.isGeminiAppPage()) {
          event.preventDefault();
          this.toggle();
        }
      }
    }
  }

  root.features = root.features || {};
  root.features.palette = new PaletteFeature();
})();
```

### File: src/features/palette/modal.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon, createModalDialog } = root.dom;
  const UI_ICONS = root.icons.UI;
  const { buildPaletteItems, filterPaletteItems } = root.palette;

  const KIND_LABELS = {
    action: 'Action',
    folder: 'Folder',
    chat: 'Chat',
  };

  function buildItemIcon(item) {
    if (item.kind === 'folder' && item.folder && root.folders?.buildFolderBadge) {
      return root.folders.buildFolderBadge(item.folder, 0, 'sm');
    }
    const path =
      item.kind === 'chat'
        ? UI_ICONS.chat
        : item.id === 'act-github-refresh' || item.id === 'act-github-full'
          ? UI_ICONS.refresh
          : item.id === 'act-trash'
            ? UI_ICONS.trash
            : UI_ICONS.spark;
    return el('span', { className: 'rgi-palette-item-icon' }, [svgIcon(path, 15)]);
  }

  function buildPaletteModal(ctrl) {
    const allItems = buildPaletteItems();
    let filtered = filterPaletteItems(allItems, '');
    let activeIdx = 0;

    const searchInput = el('input', {
      className: 'rgi-palette-input',
      attrs: {
        type: 'text',
        role: 'combobox',
        'aria-expanded': 'true',
        'aria-controls': 'rgi-palette-listbox',
        'aria-autocomplete': 'list',
        placeholder: 'Search folders, filed chats, or actions…',
        autocomplete: 'off',
        spellcheck: 'false',
        'aria-label': 'Quick Search & Command Palette',
      },
    });

    const listEl = el('div', {
      className: 'rgi-palette-list rgi-scroll-list',
      attrs: { id: 'rgi-palette-listbox', role: 'listbox', 'aria-label': 'Search results' },
    });

    const countEl = el('span');

    const updateActiveHighlight = (scroll = true) => {
      const children = Array.from(listEl.children);
      if (!children.length || !filtered.length) {
        searchInput.removeAttribute('aria-activedescendant');
        return;
      }
      children.forEach((child, i) => {
        const active = i === activeIdx;
        child.classList.toggle('rgi-active', active);
        child.setAttribute('aria-selected', String(active));
      });
      const activeRow = children[activeIdx];
      if (activeRow) {
        if (activeRow.id) searchInput.setAttribute('aria-activedescendant', activeRow.id);
        if (scroll) activeRow.scrollIntoView({ block: 'nearest' });
      }
    };

    const executeActive = () => {
      const target = filtered[activeIdx];
      if (!target) return;
      ctrl.close();
      try {
        target.run?.();
      } catch {
        // Ignore action error
      }
    };

    const renderList = () => {
      listEl.textContent = '';
      countEl.textContent = `${filtered.length} result${filtered.length === 1 ? '' : 's'} · ↑↓ navigate · Enter open`;
      if (filtered.length === 0) {
        searchInput.removeAttribute('aria-activedescendant');
        listEl.appendChild(
          el('div', {
            className: 'rgi-palette-empty',
            text: 'No matching folders, chats, or actions.',
          })
        );
        return;
      }

      if (activeIdx >= filtered.length) activeIdx = 0;
      if (activeIdx < 0) activeIdx = filtered.length - 1;

      filtered.forEach((item, idx) => {
        const isActive = idx === activeIdx;
        const optId = `rgi-palette-opt-${idx}`;
        const row = el(
          'button',
          {
            className: `rgi-palette-row${isActive ? ' rgi-active' : ''}`,
            attrs: {
              id: optId,
              type: 'button',
              role: 'option',
              tabindex: '-1',
              'aria-selected': String(isActive),
            },
            events: {
              mouseenter: () => {
                if (activeIdx === idx) return;
                activeIdx = idx;
                updateActiveHighlight(false);
              },
              click: () => {
                activeIdx = idx;
                executeActive();
              },
            },
          },
          [
            buildItemIcon(item),
            el('span', { className: 'rgi-palette-copy' }, [
              el('span', { className: 'rgi-palette-title', text: item.title }),
              item.subtitle
                ? el('span', { className: 'rgi-palette-sub', text: item.subtitle })
                : null,
            ]),
            item.shortcut
              ? el('kbd', { className: 'rgi-palette-kbd', text: item.shortcut })
              : el('span', {
                  className: `rgi-palette-kind rgi-palette-kind-${item.kind}`,
                  text: KIND_LABELS[item.kind] || item.kind,
                }),
          ]
        );
        listEl.appendChild(row);
      });

      updateActiveHighlight(true);
    };

    searchInput.addEventListener('input', () => {
      filtered = filterPaletteItems(allItems, searchInput.value);
      activeIdx = 0;
      renderList();
    });

    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (filtered.length) {
          activeIdx = (activeIdx + 1) % filtered.length;
          updateActiveHighlight(true);
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (filtered.length) {
          activeIdx = (activeIdx - 1 + filtered.length) % filtered.length;
          updateActiveHighlight(true);
        }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        executeActive();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        e.stopImmediatePropagation();
        ctrl.close();
      }
    });

    renderList();

    const { backdrop } = createModalDialog({
      titleId: 'rgi-palette-title',
      dialogClass: 'rgi-modal-palette',
      onClose: () => ctrl.close(),
      children: [
        el('h2', {
          className: 'rgi-sr-only',
          attrs: { id: 'rgi-palette-title' },
          text: 'Quick Search & Command Palette',
        }),
        el('div', { className: 'rgi-palette-search-bar' }, [
          svgIcon(UI_ICONS.spark, 16),
          searchInput,
          el('kbd', { className: 'rgi-palette-kbd', text: 'Esc' }),
        ]),
        listEl,
        el('div', { className: 'rgi-palette-footer' }, [
          countEl,
          el('span', { text: 'Alt+Shift+K' }),
        ]),
      ],
    });

    return {
      backdrop,
      focusInitial: () => searchInput.focus(),
    };
  }

  root.palette = Object.assign(root.palette || {}, { buildPaletteModal });
})();
```

### File: src/features/palette/search-index.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { normalizeText, canonicalKey } = root.dom;
  const sel = root.selectors;

  function buildPaletteItems() {
    const items = [];
    const foldersApi = root.features?.folders;
    const trashApi = root.features?.trash;
    const bulkApi = root.features?.bulkDelete;
    const handoffApi = root.features?.handoff;
    const githubApi = root.features?.githubRefresh;
    const outlineApi = root.features?.outline;
    const forkApi = root.features?.forkChat;
    const layoutApi = root.features?.layoutMode;
    const promptsApi = root.features?.prompts;
    const tagsApi = root.features?.tags;

    // 1. Quick Actions
    const actions = [
      {
        id: 'act-new-folder',
        kind: 'action',
        title: 'New folder',
        subtitle: 'Create a Material 3 folder or subfolder',
        shortcut: '',
        run: () => foldersApi?.openFolderEditorModal?.(null),
        visible: Boolean(foldersApi?.isEnabled?.()),
      },
      {
        id: 'act-handoff',
        kind: 'action',
        title: 'Send to Antigravity (Brief / Code Patch)',
        subtitle: 'Export active discussion as Markdown brief or Code Patch',
        shortcut: 'Alt+Shift+H',
        run: () => handoffApi?.openModal?.(),
        visible: Boolean(handoffApi),
      },
      {
        id: 'act-github-refresh',
        kind: 'action',
        title: 'Refresh GitHub repository',
        subtitle: 'Attach latest CODEBASE.md / DIFF.md or configure repo link',
        shortcut: '',
        run: () => githubApi?.refreshForCurrentChat?.(),
        visible: Boolean(githubApi),
      },
      {
        id: 'act-github-full',
        kind: 'action',
        title: 'Refresh GitHub (Full CODEBASE.md snapshot)',
        subtitle: 'Force full snapshot instead of Diff-Only update',
        shortcut: 'Alt+Click',
        run: () => githubApi?.refreshForCurrentChat?.({ forceFull: true }),
        visible: Boolean(githubApi && githubApi.getLinkForCurrentChat?.()),
      },
      {
        id: 'act-prompts',
        kind: 'action',
        title: 'Prompt Library (Snippets)',
        subtitle: 'Insert, create, or edit reusable prompt templates',
        shortcut: 'Alt+Shift+P',
        run: () => promptsApi?.openModal?.(),
        visible: Boolean(promptsApi),
      },
      {
        id: 'act-tags',
        kind: 'action',
        title: 'Manage tags on active chat',
        subtitle: 'Add or remove #tags for cross-folder filtering',
        shortcut: 'Alt+Shift+T',
        run: () => tagsApi?.openModal?.(),
        visible: Boolean(tagsApi),
      },
      {
        id: 'act-outline',
        kind: 'action',
        title: 'Jump to Turn (Chat outline)',
        subtitle: 'Navigate quickly across messages in the active chat',
        shortcut: 'Alt+Shift+O',
        run: () => outlineApi?.togglePopover?.(),
        visible: Boolean(outlineApi),
      },
      {
        id: 'act-fork',
        kind: 'action',
        title: 'Fork / Continue in new chat',
        subtitle: 'Summarize context & start a fresh chat in the same folder + GitHub repo',
        shortcut: 'Alt+Shift+F',
        run: () => forkApi?.forkCurrentChat?.(),
        visible: Boolean(forkApi),
      },
      {
        id: 'act-zen',
        kind: 'action',
        title: 'Toggle Zen mode',
        subtitle: 'Hide sidebar and distractions for focused reading',
        shortcut: 'Alt+Shift+Z',
        run: () => layoutApi?.toggleZenMode?.(),
        visible: Boolean(layoutApi),
      },
      {
        id: 'act-width',
        kind: 'action',
        title: 'Cycle reading width (Standard / Wide / Full)',
        subtitle: 'Expand Gemini chat width for wide code blocks & tables',
        shortcut: '',
        run: () => layoutApi?.cycleReadingWidth?.(),
        visible: Boolean(layoutApi),
      },
      {
        id: 'act-select',
        kind: 'action',
        title: 'Toggle multi-select mode',
        subtitle: 'Select, bulk move, or delete conversations',
        shortcut: 'Alt+Shift+S',
        run: () => bulkApi?.toggleSelectionMode?.(),
        visible: Boolean(bulkApi),
      },
      {
        id: 'act-trash',
        kind: 'action',
        title: 'Open Trash',
        subtitle: 'Restore or permanently purge deleted folders & chats',
        shortcut: '',
        run: () => trashApi?.openModal?.(),
        visible: Boolean(trashApi?.isEnabled?.()),
      },
    ];

    for (const act of actions) {
      if (act.visible) items.push(act);
    }

    // 2. Folders & Subfolders
    if (foldersApi?.isEnabled?.() && foldersApi.store) {
      const flat = foldersApi.store.getFlattenedTree?.() || [];
      for (const { folder } of flat) {
        const path = foldersApi.getFolderPathLabel?.(folder.id) || folder.name;
        const count = foldersApi.store.getRecursiveItemCount?.(folder.id) || 0;
        items.push({
          id: `folder:${folder.id}`,
          kind: 'folder',
          folder,
          title: folder.name,
          subtitle: `${path} · ${count} chat${count === 1 ? '' : 's'}`,
          run: () => {
            if (folder.collapsed) {
              folder.collapsed = false;
              foldersApi.store.save?.({ sync: false });
              foldersApi.renderSection?.();
            }
            foldersApi.openFolderEditorModal?.(folder);
          },
        });
      }

      // 3. Filed Conversations (even when hidden from Recent!)
      const filedItems = Object.values(foldersApi.store.state?.items || {});
      for (const item of filedItems) {
        const folderPath = foldersApi.getFolderPathLabel?.(item.folderId) || 'Folder';
        const chatTags = tagsApi?.getTagsForChat?.(item.key) || [];
        const tagSuffix = chatTags.length ? ` · ${chatTags.map((t) => `#${t}`).join(' ')}` : '';
        items.push({
          id: `filed:${item.key}`,
          kind: 'chat',
          title: item.title || 'Untitled conversation',
          subtitle: `Filed in ${folderPath}${tagSuffix}`,
          run: () => foldersApi.openFiledConversation?.(item),
        });
      }
    }

    // 4. Prompt Snippets
    if (promptsApi?.store) {
      for (const snippet of promptsApi.store.getAll()) {
        items.push({
          id: `prompt:${snippet.id}`,
          kind: 'action',
          title: `Insert: ${snippet.title}`,
          subtitle: `${snippet.category} · ${snippet.body.slice(0, 72)}`,
          run: () => promptsApi.insertPrompt(snippet.id),
        });
      }
    }

    // 5. Live Recent Conversations (deduplicated against filed chats)
    const seenKeys = new Set(items.filter((i) => i.kind === 'chat').map((i) => i.id.slice(6)));
    const recents = sel.getConversations?.({ includeHiddenByFolders: false }) || [];
    for (const conv of recents) {
      const convKey = canonicalKey(conv.id || conv.rawId);
      if (!conv.id || (convKey && seenKeys.has(convKey))) continue;
      if (convKey) seenKeys.add(convKey);
      const chatTags = tagsApi?.getTagsForChat?.(conv.id) || [];
      const tagSuffix = chatTags.length ? ` · ${chatTags.map((t) => `#${t}`).join(' ')}` : '';
      items.push({
        id: `recent:${conv.id}`,
        kind: 'chat',
        title: conv.title || 'Untitled conversation',
        subtitle: `${conv.isPinned ? 'Recent · Pinned' : 'Recent'}${tagSuffix}`,
        run: () => {
          if (conv.linkEl && conv.linkEl.isConnected) {
            conv.linkEl.click();
          } else if (conv.rowEl && conv.rowEl.isConnected) {
            conv.rowEl.click();
          }
        },
      });
    }

    return items;
  }

  function filterPaletteItems(items, query) {
    const q = normalizeText(query);
    if (!q) return items.slice(0, 40);
    const tokens = q.split(/\s+/).filter(Boolean);

    const scored = [];
    for (const item of items) {
      const hay = normalizeText(`${item.title} ${item.subtitle || ''} ${item.kind}`);
      if (!tokens.every((tok) => hay.includes(tok))) continue;
      const titleNorm = normalizeText(item.title);
      let score = 0;
      if (titleNorm === q) score += 100;
      else if (titleNorm.startsWith(q)) score += 60;
      else if (titleNorm.includes(q)) score += 35;
      if (item.kind === 'folder') score += 8;
      else if (item.kind === 'chat') score += 5;
      scored.push({ item, score });
    }
    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 40).map((s) => s.item);
  }

  root.palette = Object.assign(root.palette || {}, {
    buildPaletteItems,
    filterPaletteItems,
  });
})();
```

### File: src/features/prompts/controller.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { showToast, syncTheme, log } = root.dom;
  const sel = root.selectors;
  const { PromptsStore, buildPromptsModal } = root.prompts;

  class PromptsFeature {
    constructor() {
      this.store = new PromptsStore();
      this.mounted = false;
      this.modalEl = null;
      this._onKeyDown = this._onKeyDown.bind(this);
    }

    async init() {
      if (this.mounted) return;
      this.mounted = true;
      await this.store.load();
      document.addEventListener('keydown', this._onKeyDown, true);
      log('debug', 'PromptsFeature initialized');
    }

    isModalOpen() {
      return Boolean(this.modalEl && this.modalEl.isConnected);
    }

    closeModal() {
      if (this.modalEl && this.modalEl.isConnected) {
        this.modalEl.remove();
      }
      this.modalEl = null;
    }

    openModal() {
      if (!sel.isGeminiAppPage()) return;
      syncTheme();
      this.closeModal();
      const { backdrop, focusInitial } = buildPromptsModal(this);
      this.modalEl = backdrop;
      document.body.appendChild(backdrop);
      focusInitial();
    }

    insertPrompt(id) {
      const item = this.store.getById(id);
      if (!item) return false;
      this.closeModal();
      const ok = sel.fillPromptEditor(item.body);
      if (ok) {
        showToast(`Inserted prompt "${item.title}".`, 'success', 2600);
      } else {
        showToast('Could not locate the Gemini prompt box.', 'error');
      }
      return ok;
    }

    async savePrompt({ id = '', title, category = 'General', body }) {
      const saved = this.store.upsert({ id, title, category, body });
      if (!saved) {
        showToast('Please enter both a title and prompt text.', 'error');
        return false;
      }
      await this.store.save();
      showToast(`Saved prompt "${saved.title}".`, 'success', 2400);
      return true;
    }

    async deletePrompt(id) {
      if (this.store.remove(id)) {
        await this.store.save();
        showToast('Prompt snippet deleted.', 'info', 2200);
      }
    }

    _onKeyDown(event) {
      if (!event.isTrusted) return;
      if (event.key === 'Escape' && this.isModalOpen()) {
        event.preventDefault();
        this.closeModal();
        return;
      }
      if (
        event.altKey &&
        event.shiftKey &&
        !event.ctrlKey &&
        !event.metaKey &&
        event.key.toLowerCase() === 'p'
      ) {
        const active = document.activeElement;
        const isTyping =
          active &&
          (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.isContentEditable);
        if (!isTyping && sel.isGeminiAppPage()) {
          event.preventDefault();
          this.openModal();
        }
      }
    }
  }

  root.features = root.features || {};
  root.features.prompts = new PromptsFeature();
})();
```

### File: src/features/prompts/modal.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon, normalizeText, createModalDialog, buildModalHeader } = root.dom;
  const UI_ICONS = root.icons.UI;

  function buildPromptsModal(ctrl) {
    let editingId = null;
    let query = '';

    const searchInput = el('input', {
      className: 'rgi-field-input',
      attrs: {
        type: 'text',
        placeholder: 'Filter prompt snippets…',
        autocomplete: 'off',
        'aria-label': 'Filter prompt snippets',
      },
    });

    const listEl = el('div', { className: 'rgi-prompts-list rgi-scroll-list' });

    const titleInput = el('input', {
      className: 'rgi-field-input',
      attrs: { type: 'text', placeholder: 'Snippet title (e.g. Security Audit)', maxlength: '80' },
    });
    const catInput = el('input', {
      className: 'rgi-field-input rgi-prompts-cat-input',
      attrs: { type: 'text', placeholder: 'Category', maxlength: '24' },
    });
    const bodyArea = el('textarea', {
      className: 'rgi-field-textarea rgi-prompts-body',
      attrs: { rows: '4', placeholder: 'Prompt text to insert into Gemini…', maxlength: '4000' },
    });
    const saveBtn = el('button', {
      className: 'rgi-btn rgi-btn-primary',
      text: 'Save snippet',
      attrs: { type: 'button' },
    });
    const cancelEditBtn = el('button', {
      className: 'rgi-btn rgi-btn-secondary',
      text: 'Cancel',
      attrs: { type: 'button' },
    });
    const formPanel = el('div', { className: 'rgi-panel rgi-prompts-form', attrs: { hidden: true } }, [
      el('div', { className: 'rgi-prompts-form-row' }, [titleInput, catInput]),
      bodyArea,
      el('div', { className: 'rgi-modal-actions' }, [cancelEditBtn, saveBtn]),
    ]);

    const openForm = (existing = null) => {
      editingId = existing?.id || null;
      titleInput.value = existing?.title || '';
      catInput.value = existing?.category || 'General';
      bodyArea.value = existing?.body || '';
      saveBtn.textContent = existing ? 'Update snippet' : 'Save snippet';
      formPanel.hidden = false;
      titleInput.focus();
    };

    const closeForm = () => {
      editingId = null;
      formPanel.hidden = true;
    };

    const renderList = () => {
      listEl.textContent = '';
      const q = normalizeText(query);
      const items = ctrl.store.getAll().filter((p) => {
        if (!q) return true;
        return normalizeText(`${p.title} ${p.category} ${p.body}`).includes(q);
      });

      if (items.length === 0) {
        listEl.appendChild(
          el('div', { className: 'rgi-prompts-empty', text: 'No prompt snippets match your filter.' })
        );
        return;
      }

      for (const item of items) {
        listEl.appendChild(
          el('div', { className: 'rgi-prompt-card' }, [
            el('div', { className: 'rgi-prompt-card-main' }, [
              el('div', { className: 'rgi-prompt-card-top' }, [
                el('span', { className: 'rgi-prompt-card-title', text: item.title }),
                el('span', { className: 'rgi-pill-muted', text: item.category }),
              ]),
              el('p', { className: 'rgi-prompt-card-preview', text: item.body }),
            ]),
            el('div', { className: 'rgi-prompt-card-actions' }, [
              el(
                'button',
                {
                  className: 'rgi-btn rgi-btn-primary rgi-prompt-insert-btn',
                  text: 'Insert',
                  attrs: { type: 'button', title: 'Insert into Gemini prompt box' },
                  events: { click: () => ctrl.insertPrompt(item.id) },
                }
              ),
              el(
                'button',
                {
                  className: 'rgi-icon-btn rgi-icon-btn-sm',
                  attrs: { type: 'button', title: 'Edit snippet', 'aria-label': 'Edit snippet' },
                  events: { click: () => openForm(item) },
                },
                [svgIcon(UI_ICONS.edit, 14)]
              ),
              el(
                'button',
                {
                  className: 'rgi-icon-btn rgi-icon-btn-sm',
                  attrs: { type: 'button', title: 'Delete snippet', 'aria-label': 'Delete snippet' },
                  events: {
                    click: async () => {
                      await ctrl.deletePrompt(item.id);
                      renderList();
                    },
                  },
                },
                [svgIcon(UI_ICONS.trash, 14)]
              ),
            ]),
          ])
        );
      }
    };

    searchInput.addEventListener('input', () => {
      query = searchInput.value;
      renderList();
    });

    cancelEditBtn.addEventListener('click', closeForm);
    saveBtn.addEventListener('click', async () => {
      const ok = await ctrl.savePrompt({
        id: editingId || '',
        title: titleInput.value,
        category: catInput.value,
        body: bodyArea.value,
      });
      if (ok) {
        closeForm();
        renderList();
      }
    });

    const newBtn = el(
      'button',
      {
        className: 'rgi-btn rgi-btn-secondary',
        attrs: { type: 'button' },
        events: { click: () => openForm(null) },
      },
      [svgIcon(UI_ICONS.plus, 15), el('span', { text: 'New snippet' })]
    );

    renderList();

    const { backdrop } = createModalDialog({
      titleId: 'rgi-prompts-modal-title',
      dialogClass: 'rgi-modal-prompts',
      onClose: () => ctrl.closeModal(),
      children: [
        buildModalHeader({
          titleId: 'rgi-prompts-modal-title',
          title: 'Prompt Library',
          subtitle: `Reusable snippets · Alt+Shift+P · synced via ${root.i18n?.getBrowserBrand?.().syncName || 'Browser Sync'}`,
          icon: UI_ICONS.note,
          badgeVariant: 'accent',
          onClose: () => ctrl.closeModal(),
        }),
        el('div', { className: 'rgi-prompts-toolbar' }, [searchInput, newBtn]),
        formPanel,
        listEl,
      ],
    });

    return {
      backdrop,
      focusInitial: () => searchInput.focus(),
    };
  }

  root.prompts = Object.assign(root.prompts || {}, { buildPromptsModal });
})();
```

### File: src/features/prompts/store.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { log } = root.dom;

  const STORAGE_KEY = 'regroupini_prompts_v1';
  const MAX_PROMPTS = 100;
  const MAX_TITLE_LEN = 80;
  const MAX_BODY_LEN = 4000;

  const STARTER_PROMPTS = [
    {
      id: 'p_audit',
      title: 'Security & Code Audit',
      category: 'Review',
      body: 'Audit the attached code for security vulnerabilities, edge cases, race conditions, and maintainability issues. Group findings by severity (Critical / High / Medium / Low) with concrete fixes.',
      updatedAt: 1,
    },
    {
      id: 'p_refactor',
      title: 'Modular Refactor (< 250 lines)',
      category: 'Code',
      body: 'Refactor this module into clean, single-responsibility files (each under 250 lines) with zero external dependencies and no behavior regressions. List the exact file split first.',
      updatedAt: 1,
    },
    {
      id: 'p_tests',
      title: 'Write Unit & Edge-Case Tests',
      category: 'Test',
      body: 'Write focused unit tests covering happy paths, boundary conditions, invalid inputs, and regression edge cases for the target module.',
      updatedAt: 1,
    },
    {
      id: 'p_diff',
      title: 'Explain Diff & Impact',
      category: 'Review',
      body: 'Summarize the attached diff concisely: what changed, why it matters, potential side effects, and what should be tested before merging.',
      updatedAt: 1,
    },
  ];

  function sanitizePrompt(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const id = String(raw.id || '').trim().slice(0, 48);
    const title = String(raw.title || '').trim().slice(0, MAX_TITLE_LEN);
    const body = String(raw.body || '').trim().slice(0, MAX_BODY_LEN);
    const category = String(raw.category || 'General').trim().slice(0, 24) || 'General';
    if (!id || !title || !body) return null;
    return {
      id,
      title,
      category,
      body,
      updatedAt: Number(raw.updatedAt) || Date.now(),
    };
  }

  function sanitizePromptsList(rawList) {
    if (!Array.isArray(rawList)) return STARTER_PROMPTS.map((p) => ({ ...p }));
    const out = [];
    const seen = new Set();
    for (const item of rawList) {
      if (out.length >= MAX_PROMPTS) break;
      const clean = sanitizePrompt(item);
      if (!clean || seen.has(clean.id)) continue;
      seen.add(clean.id);
      out.push(clean);
    }
    return out;
  }

  class PromptsStore {
    constructor() {
      this.items = STARTER_PROMPTS.map((p) => ({ ...p }));
      this._listening = false;
    }

    async load() {
      const api = root.extApi;
      if (!api?.storage?.local) return;
      this.listenToChanges();
      try {
        const res = await api.storage.local.get(STORAGE_KEY);
        if (Array.isArray(res?.[STORAGE_KEY])) {
          this.items = sanitizePromptsList(res[STORAGE_KEY]);
        }
      } catch (err) {
        log('warn', 'Failed to load prompts store:', err);
      }
    }

    listenToChanges() {
      if (this._listening) return;
      const api = root.extApi;
      if (!api?.storage?.onChanged) return;
      this._listening = true;
      api.storage.onChanged.addListener((changes, areaName) => {
        if (areaName !== 'local' || !Object.prototype.hasOwnProperty.call(changes, STORAGE_KEY)) return;
        const val = changes[STORAGE_KEY].newValue;
        this.items = Array.isArray(val) ? sanitizePromptsList(val) : STARTER_PROMPTS.map((p) => ({ ...p }));
      });
    }

    async save() {
      const api = root.extApi;
      if (!api?.storage?.local) return;
      try {
        await api.storage.local.set({ [STORAGE_KEY]: this.items });
        root.syncEngine?.schedulePush?.();
      } catch (err) {
        log('warn', 'Failed to save prompts store:', err);
      }
    }

    getAll() {
      return this.items;
    }

    getById(id) {
      return this.items.find((p) => p.id === id) || null;
    }

    upsert({ id = '', title, category = 'General', body }) {
      const targetId = id || `p_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
      const clean = sanitizePrompt({ id: targetId, title, category, body, updatedAt: Date.now() });
      if (!clean) return null;
      const idx = this.items.findIndex((p) => p.id === targetId);
      if (idx >= 0) {
        this.items[idx] = clean;
      } else if (this.items.length < MAX_PROMPTS) {
        this.items.unshift(clean);
      }
      root.sync?.mutateExtraTombstones?.(root.extApi, (t) => { delete t.prompts[targetId]; });
      return clean;
    }

    remove(id) {
      const before = this.items.length;
      this.items = this.items.filter((p) => p.id !== id);
      if (this.items.length !== before) {
        root.sync?.mutateExtraTombstones?.(root.extApi, (t, now) => { t.prompts[id] = now; });
        return true;
      }
      return false;
    }
  }

  root.prompts = Object.assign(root.prompts || {}, {
    STORAGE_KEY,
    sanitizePromptsList,
    PromptsStore,
  });
})();
```

### File: src/features/tags/controller.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { canonicalKey, showToast, syncTheme, log } = root.dom;
  const sel = root.selectors;
  const { TagsStore, buildTagsModal } = root.tags;

  class TagsFeature {
    constructor() {
      this.store = new TagsStore();
      this.mounted = false;
      this.modalEl = null;
      this._onKeyDown = this._onKeyDown.bind(this);
    }

    async init() {
      if (this.mounted) return;
      this.mounted = true;
      await this.store.load();
      document.addEventListener('keydown', this._onKeyDown, true);
      log('debug', 'TagsFeature initialized');
    }

    isModalOpen() {
      return Boolean(this.modalEl && this.modalEl.isConnected);
    }

    closeModal() {
      if (this.modalEl && this.modalEl.isConnected) {
        this.modalEl.remove();
      }
      this.modalEl = null;
    }

    getTagsForChat(convKey) {
      return this.store.getTagsForChat(convKey);
    }

    async toggleTagOnChat(convKey, tag) {
      this.store.toggleTag(convKey, tag);
      await this.store.save();
    }

    openModal() {
      if (!sel.isGeminiAppPage()) return;
      const cur = sel.getCurrentConversationInfo();
      const convKey = cur ? canonicalKey(cur.id) : null;
      if (!convKey) {
        showToast('Open a saved Gemini conversation to manage its tags.', 'info');
        return;
      }
      syncTheme();
      this.closeModal();
      const title = sel.getActiveChatTitle();
      const { backdrop, focusInitial } = buildTagsModal(this, { convKey, title });
      this.modalEl = backdrop;
      document.body.appendChild(backdrop);
      focusInitial();
    }

    _onKeyDown(event) {
      if (!event.isTrusted) return;
      if (event.key === 'Escape' && this.isModalOpen()) {
        event.preventDefault();
        this.closeModal();
        return;
      }
      if (
        event.altKey &&
        event.shiftKey &&
        !event.ctrlKey &&
        !event.metaKey &&
        event.key.toLowerCase() === 't'
      ) {
        const active = document.activeElement;
        const isTyping =
          active &&
          (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.isContentEditable);
        if (!isTyping && sel.isGeminiAppPage()) {
          event.preventDefault();
          this.openModal();
        }
      }
    }
  }

  root.features = root.features || {};
  root.features.tags = new TagsFeature();
})();
```

### File: src/features/tags/modal.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon, createModalDialog, buildModalHeader } = root.dom;
  const UI_ICONS = root.icons.UI;
  const { normalizeTag } = root.tags;

  function buildTagsModal(ctrl, { convKey, title }) {
    const activeWrap = el('div', { className: 'rgi-tags-chip-list' });
    const presetWrap = el('div', { className: 'rgi-tags-chip-list' });
    const input = el('input', {
      className: 'rgi-field-input',
      attrs: {
        type: 'text',
        placeholder: 'Add custom tag (e.g. urgent, v2)…',
        maxlength: '24',
        autocomplete: 'off',
      },
    });

    const render = () => {
      const current = ctrl.store.getTagsForChat(convKey);
      const known = ctrl.store.getAllKnownTags();

      activeWrap.textContent = '';
      if (current.length === 0) {
        activeWrap.appendChild(
          el('span', { className: 'rgi-tags-empty', text: 'No tags on this chat yet.' })
        );
      } else {
        for (const tag of current) {
          activeWrap.appendChild(
            el(
              'button',
              {
                className: 'rgi-tag-chip rgi-tag-chip-active',
                attrs: { type: 'button', title: `Remove #${tag}` },
                events: {
                  click: async () => {
                    await ctrl.toggleTagOnChat(convKey, tag);
                    render();
                  },
                },
              },
              [el('span', { text: `#${tag}` }), svgIcon(UI_ICONS.close, 11)]
            )
          );
        }
      }

      presetWrap.textContent = '';
      for (const tag of known) {
        const isOn = current.includes(tag);
        presetWrap.appendChild(
          el(
            'button',
            {
              className: `rgi-tag-chip${isOn ? ' rgi-tag-chip-active' : ''}`,
              text: `#${tag}`,
              attrs: { type: 'button', 'aria-pressed': String(isOn) },
              events: {
                click: async () => {
                  await ctrl.toggleTagOnChat(convKey, tag);
                  render();
                },
              },
            }
          )
        );
      }
    };

    const addCustom = async () => {
      const tag = normalizeTag(input.value);
      if (!tag) return;
      const cur = ctrl.store.getTagsForChat(convKey);
      if (!cur.includes(tag)) {
        await ctrl.toggleTagOnChat(convKey, tag);
      }
      input.value = '';
      render();
      input.focus();
    };

    const addBtn = el('button', {
      className: 'rgi-btn rgi-btn-primary',
      text: 'Add',
      attrs: { type: 'button' },
      events: { click: addCustom },
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        addCustom();
      }
    });

    render();

    const { backdrop } = createModalDialog({
      titleId: 'rgi-tags-modal-title',
      dialogClass: 'rgi-modal-tags',
      onClose: () => ctrl.closeModal(),
      children: [
        buildModalHeader({
          titleId: 'rgi-tags-modal-title',
          title: 'Chat Tags',
          subtitle: `${title} · Search #tag anytime with Alt+Shift+K`,
          icon: UI_ICONS.spark,
          badgeVariant: 'accent',
          onClose: () => ctrl.closeModal(),
        }),
        el('div', { className: 'rgi-field' }, [
          el('span', { className: 'rgi-field-label', text: 'Active tags' }),
          activeWrap,
        ]),
        el('div', { className: 'rgi-tags-add-row' }, [input, addBtn]),
        el('div', { className: 'rgi-field' }, [
          el('span', { className: 'rgi-field-label', text: 'Quick tags' }),
          presetWrap,
        ]),
      ],
    });

    return {
      backdrop,
      focusInitial: () => input.focus(),
    };
  }

  root.tags = Object.assign(root.tags || {}, { buildTagsModal });
})();
```

### File: src/features/tags/store.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { canonicalKey, createSafeMap, log } = root.dom;

  const STORAGE_KEY = 'regroupini_tags_v1';
  const MAX_CHATS = 1000;
  const MAX_TAGS_PER_CHAT = 8;
  const PRESET_TAGS = ['bug', 'archi', 'todo', 'review', 'spec', 'done'];

  function normalizeTag(raw) {
    const clean = String(raw || '')
      .trim()
      .replace(/^#+/, '')
      .toLowerCase()
      .replace(/[^a-z0-9_-]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 24);
    return clean;
  }

  function sanitizeTagList(rawList) {
    if (!Array.isArray(rawList)) return [];
    const out = [];
    const seen = new Set();
    for (const item of rawList) {
      if (out.length >= MAX_TAGS_PER_CHAT) break;
      const t = normalizeTag(item);
      if (!t || seen.has(t)) continue;
      seen.add(t);
      out.push(t);
    }
    return out;
  }

  function sanitizeTagsMap(rawMap) {
    const out = createSafeMap();
    if (!rawMap || typeof rawMap !== 'object') return out;
    let count = 0;
    for (const [k, v] of Object.entries(rawMap)) {
      if (count >= MAX_CHATS) break;
      const key = canonicalKey(k);
      if (!key) continue;
      const list = sanitizeTagList(v);
      if (list.length > 0) {
        out[key] = list;
        count += 1;
      }
    }
    return out;
  }

  class TagsStore {
    constructor() {
      this.byChat = createSafeMap();
      this._listening = false;
    }

    async load() {
      const api = root.extApi;
      if (!api?.storage?.local) return;
      this.listenToChanges();
      try {
        const res = await api.storage.local.get(STORAGE_KEY);
        this.byChat = sanitizeTagsMap(res?.[STORAGE_KEY]);
      } catch (err) {
        log('warn', 'Failed to load tags store:', err);
      }
    }

    listenToChanges() {
      if (this._listening) return;
      const api = root.extApi;
      if (!api?.storage?.onChanged) return;
      this._listening = true;
      api.storage.onChanged.addListener((changes, areaName) => {
        if (areaName !== 'local' || !Object.prototype.hasOwnProperty.call(changes, STORAGE_KEY)) return;
        this.byChat = sanitizeTagsMap(changes[STORAGE_KEY].newValue);
      });
    }

    async save() {
      const api = root.extApi;
      if (!api?.storage?.local) return;
      try {
        await api.storage.local.set({ [STORAGE_KEY]: this.byChat });
        root.syncEngine?.schedulePush?.();
      } catch (err) {
        log('warn', 'Failed to save tags store:', err);
      }
    }

    getTagsForChat(convKey) {
      const key = canonicalKey(convKey);
      return key && Array.isArray(this.byChat[key]) ? [...this.byChat[key]] : [];
    }

    setTagsForChat(convKey, tags) {
      const key = canonicalKey(convKey);
      if (!key) return [];
      const clean = sanitizeTagList(tags);
      if (clean.length === 0) {
        delete this.byChat[key];
        root.sync?.mutateExtraTombstones?.(root.extApi, (t, now) => {
          t.tagDel[key] = now;
          delete t.tagTs[key];
        });
      } else {
        this.byChat[key] = clean;
        root.sync?.mutateExtraTombstones?.(root.extApi, (t, now) => {
          t.tagTs[key] = now;
          delete t.tagDel[key];
        });
      }
      return clean;
    }

    toggleTag(convKey, rawTag) {
      const tag = normalizeTag(rawTag);
      if (!tag) return this.getTagsForChat(convKey);
      const cur = this.getTagsForChat(convKey);
      const next = cur.includes(tag) ? cur.filter((t) => t !== tag) : [...cur, tag];
      return this.setTagsForChat(convKey, next);
    }

    getAllKnownTags() {
      const set = new Set(PRESET_TAGS);
      for (const list of Object.values(this.byChat)) {
        for (const t of list) set.add(t);
      }
      return Array.from(set).sort();
    }
  }

  root.tags = Object.assign(root.tags || {}, {
    STORAGE_KEY,
    PRESET_TAGS,
    normalizeTag,
    sanitizeTagsMap,
    TagsStore,
  });
})();
```

### File: src/features/token-counter/controller.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, log, ensureBottomDock, syncTelemetryDock } = root.dom;
  const sel = root.selectors;

  function estimateTokens(text) {
    const len = String(text || '').trim().length;
    return len === 0 ? 0 : Math.max(1, Math.round(len / 4));
  }

  function formatCompact(n) {
    if (n >= 100000) return `${Math.round(n / 1000)}k`;
    if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
    return String(n);
  }

  const TURN_NODE_SELECTOR =
    'user-query, model-response, [data-test-id="user-query"], [data-test-id="model-response"]';

  class TokenCounterFeature {
    constructor() {
      this.mounted = false;
      this.enabled = true;
      this.pillEl = null;
      this.timer = null;
      this.pollTimer = null;
      this._cachedTurnCount = -1;
      this._cachedLastLen = -1;
      this._cachedChatTok = 0;
      this._onInput = this._onInput.bind(this);
    }

    init(initialSettings = {}) {
      if (this.mounted) return;
      this.mounted = true;
      this.enabled = initialSettings.showTokenCounter !== false;
      document.addEventListener('input', this._onInput, true);
      this.pollTimer = setInterval(() => {
        if (!document.hidden && this.enabled && !root.isBulkOperationActive) {
          this.render({ refreshThread: true });
        }
      }, 4000);
      this.scheduleUpdate(true);
      log('debug', 'TokenCounterFeature initialized');
    }

    updateSettings(nextSettings = {}) {
      this.enabled = nextSettings.showTokenCounter !== false;
      if (!this.enabled) {
        if (this.pillEl && this.pillEl.isConnected) this.pillEl.hidden = true;
        syncTelemetryDock();
        return;
      }
      this.scheduleUpdate(true);
    }

    onRouteChange() {
      this._cachedTurnCount = -1;
      this._cachedLastLen = -1;
      this.scheduleUpdate(true);
    }

    _onInput(event) {
      if (!this.enabled || root.isBulkOperationActive) return;
      const target = event.target;
      if (target instanceof Element && !sel.isOwnedByExtension(target)) {
        this.scheduleUpdate(false);
      }
    }

    scheduleUpdate(refreshThread = false) {
      if (!this.mounted || !this.enabled) return;
      if (refreshThread) this._pendingThreadRefresh = true;
      if (this.timer) clearTimeout(this.timer);
      this.timer = setTimeout(() => {
        this.timer = null;
        const doThread = Boolean(this._pendingThreadRefresh);
        this._pendingThreadRefresh = false;
        this.render({ refreshThread: doThread });
      }, 300);
    }

    _measureThreadTokens(force) {
      const nodes = document.querySelectorAll(TURN_NODE_SELECTOR);
      const count = nodes.length;
      const lastLen = count > 0 ? (nodes[count - 1].textContent || '').length : 0;
      if (!force && count === this._cachedTurnCount && lastLen === this._cachedLastLen) {
        return { chatTok: this._cachedChatTok, turnCount: count };
      }
      let chatChars = 0;
      for (const n of nodes) chatChars += (n.textContent || '').length;
      this._cachedTurnCount = count;
      this._cachedLastLen = lastLen;
      this._cachedChatTok = chatChars > 0 ? Math.max(1, Math.round(chatChars / 4)) : 0;
      return { chatTok: this._cachedChatTok, turnCount: count };
    }

    render({ refreshThread = false } = {}) {
      if (!this.enabled || !sel.isGeminiAppPage()) {
        if (this.pillEl && this.pillEl.isConnected) this.pillEl.hidden = true;
        syncTelemetryDock();
        return;
      }

      const editor = sel.findPromptEditor();
      const draftText = editor ? editor.value ?? editor.textContent ?? '' : '';
      const draftTok = estimateTokens(draftText);

      const { chatTok, turnCount } = this._measureThreadTokens(
        refreshThread || this._cachedTurnCount < 0
      );

      if (draftTok === 0 && chatTok === 0) {
        if (this.pillEl && this.pillEl.isConnected) this.pillEl.hidden = true;
        syncTelemetryDock();
        return;
      }

      if (!this.pillEl) {
        this.pillEl = el('span', {
          className: 'rgi-token-pill',
          dataset: { rgiOwned: 'true' },
          attrs: { role: 'status', 'aria-live': 'off' },
        });
      }

      const label =
        draftTok > 0 && chatTok > 0
          ? `~${formatCompact(draftTok)} + ${formatCompact(chatTok)} tok`
          : draftTok > 0
            ? `~${formatCompact(draftTok)} tok`
            : `~${formatCompact(chatTok)} tok`;

      this.pillEl.textContent = label;
      this.pillEl.title = `Estimated tokens — Draft prompt: ~${draftTok.toLocaleString()} · Active chat (${turnCount} msgs): ~${chatTok.toLocaleString()}`;

      const slot = ensureBottomDock()?.tokensSlot;
      if (slot && this.pillEl.parentElement !== slot) {
        slot.appendChild(this.pillEl);
      }
      this.pillEl.hidden = false;
      syncTelemetryDock();
    }
  }

  root.features = root.features || {};
  root.features.tokenCounter = new TokenCounterFeature();
})();
```

### File: src/features/trash/actions.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { canonicalKey, showToast } = root.dom;
  const sel = root.selectors;

  const trashActionMethods = {
    async moveToTrash({ conversations = [], folders = [] }) {
      const res = this.store.addItems({ conversations, folders });
      if (res.addedFolders > 0 || res.addedConvs > 0) {
        await this.store.save();
        this.syncUI();
        root.features?.folders?.scheduleSync?.();
        root.features?.bulkDelete?.scheduleSync?.();
      }
      return res;
    },

    async restoreFolder(folderId, silent = false) {
      const folderObj = this.store.takeFolder(folderId);
      if (!folderObj) return false;

      const foldersApi = root.features?.folders;
      if (foldersApi && typeof foldersApi.restoreTrashedFolder === 'function') {
        await foldersApi.restoreTrashedFolder(folderObj);
      }

      await this.store.save();
      this.syncUI();
      if (this.modal.isOpen()) this.modal.render();
      if (!silent) showToast(`Restored folder "${folderObj.name}".`, 'success');
      return true;
    },

    async restoreConversation(key, silent = false) {
      const convObj = this.store.takeConversation(key);
      if (!convObj) return false;

      await this.store.save();

      const live = sel.findConversationById(convObj.id, {
        includeHiddenByFolders: true,
        includeTrashed: true,
      });
      if (live && live.rowEl) {
        live.rowEl.classList.remove('rgi-row-in-trash-hidden');
      }

      const foldersApi = root.features?.folders;
      let restoredIntoFolderName = null;
      if (convObj.originalFolderId && foldersApi?.getFolderById?.(convObj.originalFolderId)) {
        await foldersApi.restoreConversationToFolder(convObj, convObj.originalFolderId);
        restoredIntoFolderName = foldersApi.getFolderById(convObj.originalFolderId)?.name || null;
      }

      this.syncUI();
      foldersApi?.scheduleSync?.();
      root.features?.bulkDelete?.scheduleSync?.();
      if (this.modal.isOpen()) this.modal.render();

      if (!silent) {
        showToast(
          restoredIntoFolderName
            ? `Restored "${convObj.title}" to "${restoredIntoFolderName}".`
            : `Restored "${convObj.title}" to Recent.`,
          'success'
        );
      }
      return true;
    },

    async restoreAll() {
      if (this.isPurging) return;
      const st = this.store.state;
      const folderCount = st.folders.length;
      const convCount = st.conversations.length;
      if (folderCount === 0 && convCount === 0) return;

      const foldersApi = root.features?.folders;
      const foldersStore = foldersApi?.store;
      let foldersMutated = false;

      for (const f of this.store.getFoldersTopDown()) {
        const folderObj = this.store.takeFolder(f.id);
        if (folderObj && foldersStore?.restoreFolder) {
          if (foldersStore.restoreFolder(folderObj)) foldersMutated = true;
        }
      }

      const restoredConvs = [];
      for (const c of st.conversations.slice()) {
        const convObj = this.store.takeConversation(c.key);
        if (!convObj) continue;
        restoredConvs.push(convObj);
        if (convObj.originalFolderId && foldersStore?.getFolderById?.(convObj.originalFolderId)) {
          foldersStore.assignConversations([convObj], convObj.originalFolderId);
          foldersMutated = true;
        }
      }

      if (foldersMutated && foldersStore?.save) {
        await foldersStore.save();
      }
      await this.store.save();

      if (restoredConvs.length > 0) {
        const keySet = new Set(restoredConvs.map((c) => canonicalKey(c.key || c.id)));
        const allLive = sel.getConversations({
          excludePinned: false,
          includeHiddenByFolders: true,
          includeTrashed: true,
        });
        for (const live of allLive) {
          if (keySet.has(canonicalKey(live.id)) && live.rowEl) {
            live.rowEl.classList.remove('rgi-row-in-trash-hidden');
          }
        }
      }

      this.syncUI();
      foldersApi?.scheduleSync?.();
      root.features?.bulkDelete?.scheduleSync?.();
      if (this.modal.isOpen()) this.modal.render();

      const parts = [];
      if (folderCount > 0) parts.push(`${folderCount} folder${folderCount > 1 ? 's' : ''}`);
      if (convCount > 0) parts.push(`${convCount} conversation${convCount > 1 ? 's' : ''}`);
      showToast(`Restored ${parts.join(' and ')}.`, 'success');
    },

    async removeConversationEntryOnly(key) {
      const normKey = canonicalKey(key);
      if (!normKey) return;
      const removed = this.store.removeConversations(new Set([normKey]));
      if (removed > 0) {
        await this.store.save();
        this.syncUI();
        if (this.modal.isOpen()) this.modal.render();
        showToast('Removed entry from Trash.', 'info');
      }
    },
  };

  root.trash = Object.assign(root.trash || {}, { trashActionMethods });
})();
```

### File: src/features/trash/controller.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { hasExternalMutations, syncTheme, log } = root.dom;
  const sel = root.selectors;
  const {
    POLICY_LABELS,
    TrashStore,
    TrashPurgeRunner,
    TrashModal,
    TrashSidebarEntry,
    trashActionMethods,
  } = root.trash;

  class TrashFeature {
    constructor() {
      this.settings = { ...root.settings.DEFAULTS };
      this.store = new TrashStore();
      this.purgeRunner = new TrashPurgeRunner(this);
      this.modal = new TrashModal(this);
      this.sidebarEntry = new TrashSidebarEntry(this);

      this.mounted = false;
      this.syncTimer = null;
      this.observer = null;

      this._onMutations = this._onMutations.bind(this);
    }

    get isPurging() {
      return this.purgeRunner.isPurging;
    }

    get abortPurge() {
      return this.purgeRunner.abortPurge;
    }

    set abortPurge(val) {
      this.purgeRunner.abortPurge = Boolean(val);
    }

    get purgeProgress() {
      return this.purgeRunner.progress;
    }

    isEnabled() {
      return Boolean(this.settings.enableTrash);
    }

    getPolicy() {
      return this.settings.trashAutoPurge || '1h';
    }

    getPolicyLabel(policy = this.getPolicy()) {
      return POLICY_LABELS[policy] || '1 hour';
    }

    getTotalCount() {
      return this.store.getTotalCount();
    }

    getStateSnapshot() {
      const st = this.store.state;
      return {
        trashEnabled: this.isEnabled(),
        trashAutoPurge: this.getPolicy(),
        trashCount: st.folders.length + st.conversations.length,
        trashFolderCount: st.folders.length,
        trashConversationCount: st.conversations.length,
        isPurgingTrash: this.isPurging,
      };
    }

    openModal() {
      this.modal.open();
    }

    closeModal() {
      this.modal.close();
    }

    purgeItems(opts) {
      return this.purgeRunner.purgeItems(opts);
    }

    checkAutoPurge() {
      return this.purgeRunner.checkAutoPurge();
    }

    renderSidebarEntry() {
      this.sidebarEntry.render();
    }

    async init(initialSettings) {
      if (this.mounted) return;
      this.mounted = true;
      this.settings = { ...this.settings, ...initialSettings };

      await this.store.load();
      this.store.listenToChanges(() => {
        this.scheduleSync();
        if (this.modal.isOpen()) this.modal.render();
      });

      this.observer = new MutationObserver(this._onMutations);
      if (document.body) {
        this.observer.observe(document.body, { childList: true, subtree: true });
      }

      this.sidebarEntry.initDragListeners();
      this.syncUI();
      this.purgeRunner.startAutoScheduler();
      log('debug', 'TrashFeature initialized');
    }

    updateSettings(nextSettings) {
      const prevPolicy = this.settings.trashAutoPurge;
      const wasEnabled = this.isEnabled();
      this.settings = { ...this.settings, ...nextSettings };
      const nowEnabled = this.isEnabled();

      if (wasEnabled && !nowEnabled) {
        this.closeModal();
        this.sidebarEntry.teardown();
      } else {
        this.syncUI();
      }

      if (this.modal.isOpen()) this.modal.render();
      if (nowEnabled && prevPolicy !== this.settings.trashAutoPurge) {
        this.checkAutoPurge();
      }

      root.features?.bulkDelete?.scheduleSync?.();
    }

    _onMutations(mutations) {
      if (root.isBulkOperationActive) return;
      if (!this.isEnabled() && this.getTotalCount() === 0) return;
      if (hasExternalMutations(mutations, sel.isOwnedByExtension, { ignoreMainChat: true })) {
        this.scheduleSync();
      }
    }

    scheduleSync() {
      if (this.syncTimer !== null) return;
      this.syncTimer = setTimeout(() => {
        this.syncTimer = null;
        this.syncUI();
      }, 130);
    }

    syncUI() {
      if (!sel.isGeminiAppPage()) return;
      syncTheme();

      const sidebar = sel.findSidebarRoot();
      if (!sidebar) return;

      if (!this.isEnabled()) {
        this.sidebarEntry.teardown();
        return;
      }

      sel.preserveSidebarScroll(sidebar, () => {
        this.sidebarEntry.syncTrashedRows(sidebar);

        const sidebarWidth = sidebar.getBoundingClientRect().width;
        if (sidebarWidth > 0 && sidebarWidth < 150) {
          if (this.sidebarEntry.rowWrapEl && this.sidebarEntry.rowWrapEl.isConnected) {
            this.sidebarEntry.rowWrapEl.remove();
          }
          return;
        }

        if (this.sidebarEntry.ensureMounted(sidebar)) {
          this.sidebarEntry.render();
        }
      });
    }
  }

  Object.assign(TrashFeature.prototype, trashActionMethods);

  root.features = root.features || {};
  root.features.trash = new TrashFeature();
})();
```

### File: src/features/trash/drag-to-trash.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { canonicalKey, showToast } = root.dom;
  const sel = root.selectors;

  class TrashDragDrop {
    constructor(controller) {
      this.ctrl = controller;
      this._onFallbackDragStart = this._onFallbackDragStart.bind(this);
      this._onFallbackDragEnd = this._onFallbackDragEnd.bind(this);
    }

    init() {
      document.addEventListener('dragstart', this._onFallbackDragStart, false);
      document.addEventListener('dragend', this._onFallbackDragEnd, false);
    }

    clearVisuals() {
      document.documentElement.classList.remove('rgi-dragging-chat');
      document.querySelectorAll('.rgi-drop-target-hover').forEach((node) => {
        node.classList.remove('rgi-drop-target-hover');
      });
    }

    _onFallbackDragStart(event) {
      if (!event.isTrusted || !this.ctrl.isEnabled() || root.features?.folders?.isEnabled()) return;
      if (root.features?.bulkDelete?.selectionMode || this.ctrl.isPurging) return;
      const target = event.target;
      if (!(target instanceof Element)) return;

      const recentRow = target.closest('[data-rgi-drag-conv-id]');
      if (!recentRow) return;
      const conv = sel.findConversationById(recentRow.dataset.rgiDragConvId, {
        includeHiddenByFolders: true,
      });
      if (!conv) return;
      const key = canonicalKey(conv.id);
      if (!key) return;

      root.activeDrag = {
        kind: 'chat',
        key,
        id: conv.id,
        rawId: conv.rawId,
        title: conv.title,
        url: conv.url || sel.buildConversationUrl(conv.rawId),
        fromFolderId: null,
      };
      if (event.dataTransfer) {
        event.dataTransfer.effectAllowed = 'move';
        event.dataTransfer.setData('text/plain', conv.title);
      }
      document.documentElement.classList.add('rgi-dragging-chat');
    }

    _onFallbackDragEnd() {
      if (root.features?.folders?.isEnabled()) return;
      root.activeDrag = null;
      this.clearVisuals();
    }

    attachDropTarget(btn) {
      btn.addEventListener('dragover', (e) => {
        const dragged = root.activeDrag;
        if (!dragged || this.ctrl.isPurging || root.features?.bulkDelete?.selectionMode) return;
        if (dragged.kind !== 'chat' && dragged.kind !== 'folder') return;
        e.preventDefault();
        e.stopPropagation();
        if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
        btn.classList.add('rgi-drop-target-hover');
      });

      btn.addEventListener('dragleave', (e) => {
        if (!btn.contains(e.relatedTarget)) {
          btn.classList.remove('rgi-drop-target-hover');
        }
      });

      btn.addEventListener('drop', async (e) => {
        const dragged = root.activeDrag;
        if (!e.isTrusted || !dragged || this.ctrl.isPurging || root.features?.bulkDelete?.selectionMode) return;
        if (dragged.kind !== 'chat' && dragged.kind !== 'folder') return;
        e.preventDefault();
        e.stopPropagation();
        root.activeDrag = null;
        this.clearVisuals();

        if (dragged.kind === 'folder') {
          await root.features?.folders?.deleteFolder?.(dragged.folderId);
          return;
        }
        await this._handleDropConversation(dragged);
      });
    }

    async _handleDropConversation(dragged) {
      const foldersApi = root.features?.folders;
      const folderInfo = foldersApi?.getFolderInfoForConversation?.(dragged.id) || null;
      const originalFolderId = dragged.fromFolderId || folderInfo?.folderId || null;
      const originalFolderName =
        folderInfo?.folderName ||
        (originalFolderId ? foldersApi?.getFolderPathLabel?.(originalFolderId) : '') ||
        '';

      if (originalFolderId && foldersApi?.onConversationsDeleted) {
        await foldersApi.onConversationsDeleted([dragged.id]);
      }

      const res = await this.ctrl.moveToTrash({
        conversations: [
          {
            id: dragged.id,
            rawId: dragged.rawId,
            title: dragged.title,
            url: dragged.url || sel.buildConversationUrl(dragged.rawId),
            originalFolderId,
            originalFolderName,
          },
        ],
      });

      if (res.addedConvs > 0) {
        const policy = this.ctrl.getPolicy();
        showToast(
          `Moved "${dragged.title}" to Trash (${
            policy === 'manual' ? 'manual purge' : `auto-purge: ${this.ctrl.getPolicyLabel()}`
          }).`,
          'info'
        );
      }
    }
  }

  root.trash = Object.assign(root.trash || {}, { TrashDragDrop });
})();
```

### File: src/features/trash/modal-progress.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon } = root.dom;
  const UI_ICONS = root.icons.UI;

  function buildTrashProgressBox(ctrl, onRender) {
    const { completed, total, failed } = ctrl.purgeProgress;
    const pct = total > 0 ? Math.min(100, Math.round((completed / total) * 100)) : 0;

    return el('div', { className: 'rgi-panel rgi-trash-progress-box' }, [
      el('div', { className: 'rgi-tb-progress-head' }, [
        el('span', {
          className: 'rgi-tb-progress-label',
          text: ctrl.abortPurge ? 'Stopping purge…' : 'Permanently deleting conversations…',
        }),
        el('span', {
          className: 'rgi-tb-progress-stats',
          text: failed > 0 ? `${completed}/${total} (${failed} err)` : `${completed}/${total}`,
        }),
      ]),
      el('div', { className: 'rgi-progress-track' }, [
        el('div', { className: 'rgi-progress-fill', style: { width: `${pct}%` } }),
      ]),
      el(
        'button',
        {
          className: 'rgi-btn rgi-btn-stop',
          attrs: { type: 'button', disabled: ctrl.abortPurge },
          events: {
            click: () => {
              ctrl.abortPurge = true;
              onRender();
            },
          },
        },
        [svgIcon(UI_ICONS.stop, 14), el('span', { text: ctrl.abortPurge ? 'Stopping…' : 'Stop' })]
      ),
    ]);
  }

  function updateTrashProgressUI(modalEl, ctrl) {
    const box = modalEl.querySelector('.rgi-trash-progress-box');
    if (!box) return false;

    const { completed, total, failed, etaMs } = ctrl.purgeProgress;
    const pct = total > 0 ? Math.min(100, Math.round((completed / total) * 100)) : 0;
    const label = box.querySelector('.rgi-tb-progress-label');
    const stats = box.querySelector('.rgi-tb-progress-stats');
    const fill = box.querySelector('.rgi-progress-fill');
    const stopBtn = box.querySelector('.rgi-btn-stop');

    const etaStr =
      etaMs && etaMs > 0 && !ctrl.abortPurge
        ? ` · ~${Math.max(1, Math.ceil(etaMs / 1000))}s`
        : '';
    if (label) {
      label.textContent = ctrl.abortPurge ? 'Stopping purge…' : 'Permanently deleting conversations…';
    }
    if (stats) {
      stats.textContent =
        failed > 0 ? `${completed}/${total} (${failed} err)${etaStr}` : `${completed}/${total}${etaStr}`;
    }
    if (fill) fill.style.width = `${pct}%`;
    if (stopBtn) stopBtn.disabled = ctrl.abortPurge;
    return true;
  }

  root.trash = Object.assign(root.trash || {}, {
    buildTrashProgressBox,
    updateTrashProgressUI,
  });
})();
```

### File: src/features/trash/modal-rows.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon, canonicalKey } = root.dom;
  const UI_ICONS = root.icons.UI;
  const sel = root.selectors;
  const { formatRemaining } = root.trash;

  function buildTrashEmptyState(ctrl, policy) {
    return el('div', { className: 'rgi-panel rgi-trash-empty' }, [
      svgIcon(UI_ICONS.trashOutline, 32),
      el('p', { className: 'rgi-trash-empty-title', text: 'Trash is empty' }),
      el('p', {
        className: 'rgi-trash-empty-sub',
        text:
          policy === 'manual'
            ? 'Deleted folders and conversations will wait here until you purge them manually.'
            : `Deleted folders and conversations wait here for ${ctrl.getPolicyLabel(policy)} before permanent auto-purge.`,
      }),
    ]);
  }

  function buildTrashFolderRow(ctrl, f, remaining, foldersApi) {
    const badge = foldersApi?.buildFolderBadge
      ? foldersApi.buildFolderBadge(f, f.parentId ? 1 : 0, 'sm')
      : el('span', {
          className: 'rgi-folder-badge',
          text: f.name[0]?.toUpperCase() || 'F',
          style: { backgroundColor: f.color },
        });

    return el('div', { className: 'rgi-trash-item' }, [
      badge,
      el('div', { className: 'rgi-trash-item-copy' }, [
        el('div', { className: 'rgi-trash-item-title', text: f.name, attrs: { title: f.name } }),
        el('div', { className: 'rgi-trash-item-meta', text: `Folder · ${remaining}` }),
      ]),
      el('div', { className: 'rgi-trash-item-actions' }, [
        el(
          'button',
          {
            className: 'rgi-icon-btn',
            attrs: { type: 'button', title: 'Restore folder', 'aria-label': `Restore ${f.name}` },
            events: { click: () => ctrl.restoreFolder(f.id) },
          },
          [svgIcon(UI_ICONS.restore, 16)]
        ),
        el(
          'button',
          {
            className: 'rgi-icon-btn rgi-trash-del-btn',
            attrs: { type: 'button', title: 'Delete permanently', 'aria-label': `Delete ${f.name} permanently` },
            events: { click: () => ctrl.purgeItems({ folderIds: [f.id] }) },
          },
          [svgIcon(UI_ICONS.trash, 15)]
        ),
      ]),
    ]);
  }

  function buildTrashConversationRow(ctrl, c, remaining, isLoaded) {
    const metaBits = [];
    if (c.originalFolderName) metaBits.push(`From ${c.originalFolderName}`);
    metaBits.push(remaining);
    if (!isLoaded) metaBits.push('Not loaded in sidebar');

    return el('div', { className: 'rgi-trash-item' }, [
      el('span', { className: 'rgi-trash-chat-icon', attrs: { 'aria-hidden': 'true' } }, [
        svgIcon(UI_ICONS.chat, 15),
      ]),
      el('div', { className: 'rgi-trash-item-copy' }, [
        el('div', { className: 'rgi-trash-item-title', text: c.title, attrs: { title: c.title } }),
        el('div', { className: 'rgi-trash-item-meta', text: metaBits.join(' · ') }),
      ]),
      el('div', { className: 'rgi-trash-item-actions' }, [
        el(
          'button',
          {
            className: 'rgi-icon-btn',
            attrs: { type: 'button', title: 'Restore conversation', 'aria-label': `Restore ${c.title}` },
            events: { click: () => ctrl.restoreConversation(c.key) },
          },
          [svgIcon(UI_ICONS.restore, 16)]
        ),
        isLoaded
          ? el(
              'button',
              {
                className: 'rgi-icon-btn rgi-trash-del-btn',
                attrs: {
                  type: 'button',
                  title: 'Delete permanently from Gemini',
                  'aria-label': `Delete ${c.title} permanently`,
                },
                events: { click: () => ctrl.purgeItems({ convKeys: [c.key] }) },
              },
              [svgIcon(UI_ICONS.trash, 15)]
            )
          : el(
              'button',
              {
                className: 'rgi-icon-btn',
                attrs: {
                  type: 'button',
                  title: 'Remove entry from Trash list (not loaded in sidebar)',
                  'aria-label': `Remove ${c.title} from Trash`,
                },
                events: { click: () => ctrl.removeConversationEntryOnly(c.key) },
              },
              [svgIcon(UI_ICONS.close, 15)]
            ),
      ]),
    ]);
  }

  function buildTrashItemList(ctrl, st, policy) {
    const listEl = el('div', { className: 'rgi-trash-list rgi-scroll-list' });
    const foldersApi = root.features?.folders;
    const loadedKeys = new Set();
    if (st.conversations.length > 0) {
      const allLive = sel.getConversations({
        excludePinned: false,
        includeHiddenByFolders: true,
        includeTrashed: true,
      });
      for (const live of allLive) {
        const k = canonicalKey(live.id || live.rawId);
        if (k) loadedKeys.add(k);
      }
    }

    const combined = [
      ...st.folders.map((f) => ({ kind: 'folder', trashedAt: f.trashedAt, data: f })),
      ...st.conversations.map((c) => ({ kind: 'conv', trashedAt: c.trashedAt, data: c })),
    ].sort((a, b) => (b.trashedAt || 0) - (a.trashedAt || 0));

    let hasUnloaded = false;

    for (const entry of combined) {
      const remaining = formatRemaining(entry.trashedAt, policy);
      if (entry.kind === 'folder') {
        listEl.appendChild(buildTrashFolderRow(ctrl, entry.data, remaining, foldersApi));
      } else {
        const key = canonicalKey(entry.data.key || entry.data.id || entry.data.rawId);
        const isLoaded = Boolean(key && loadedKeys.has(key));
        if (!isLoaded) hasUnloaded = true;
        listEl.appendChild(buildTrashConversationRow(ctrl, entry.data, remaining, isLoaded));
      }
    }

    return { listEl, hasUnloaded };
  }

  function buildTrashUnloadedHint(onLoaded) {
    return el('div', { className: 'rgi-trash-unloaded-hint' }, [
      el('span', { text: 'Some older conversations are not loaded in the sidebar yet.' }),
      el('button', {
        className: 'rgi-link-btn',
        text: 'Load more',
        attrs: { type: 'button' },
        events: {
          click: async () => {
            await root.features?.bulkDelete?.loadMoreRecent?.();
            onLoaded();
          },
        },
      }),
    ]);
  }

  root.trash = Object.assign(root.trash || {}, {
    buildTrashEmptyState,
    buildTrashItemList,
    buildTrashUnloadedHint,
  });
})();
```

### File: src/features/trash/modal.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon, showToast, createModalDialog, buildModalHeader } = root.dom;
  const UI_ICONS = root.icons.UI;
  const {
    buildTrashEmptyState,
    buildTrashItemList,
    buildTrashUnloadedHint,
    buildTrashProgressBox,
    updateTrashProgressUI,
  } = root.trash;

  class TrashModal {
    constructor(controller) {
      this.ctrl = controller;
      this.modalEl = null;
      this.countdownInterval = null;
      this.confirmingEmpty = false;
      this.confirmEmptyTimer = null;
      this._onKeyDown = this._onKeyDown.bind(this);
    }

    _resetEmptyConfirm() {
      this.confirmingEmpty = false;
      if (this.confirmEmptyTimer) {
        clearTimeout(this.confirmEmptyTimer);
        this.confirmEmptyTimer = null;
      }
    }

    isOpen() {
      return Boolean(this.modalEl && this.modalEl.isConnected);
    }

    open() {
      this.close(true);
      document.addEventListener('keydown', this._onKeyDown, true);

      const { backdrop } = createModalDialog({
        titleId: 'rgi-trash-modal-title',
        dialogClass: 'rgi-modal-trash',
        onClose: () => this.close(),
        canDismiss: () => !this.ctrl.isPurging,
      });
      this.modalEl = backdrop;

      document.body.appendChild(this.modalEl);
      this.ctrl.renderSidebarEntry();
      this.render();
      const firstFocus = this.modalEl.querySelector('button:not([disabled]), select:not([disabled])');
      if (firstFocus) firstFocus.focus({ preventScroll: true });

      this.countdownInterval = setInterval(() => {
        if (this.isOpen() && !this.ctrl.isPurging && !this.confirmingEmpty) this.render();
      }, 30000);
    }

    close(silent = false) {
      const wasOpen = this.isOpen();
      document.removeEventListener('keydown', this._onKeyDown, true);
      this._resetEmptyConfirm();
      if (this.countdownInterval) {
        clearInterval(this.countdownInterval);
        this.countdownInterval = null;
      }
      if (this.modalEl && this.modalEl.isConnected) this.modalEl.remove();
      this.modalEl = null;
      if (wasOpen && !silent) this.ctrl.renderSidebarEntry();
    }

    _onKeyDown(event) {
      if (!event.isTrusted) return;
      if (event.key === 'Escape' && this.isOpen() && !this.ctrl.isPurging) {
        event.preventDefault();
        this.close();
      }
    }

    updateProgressUI() {
      if (!this.modalEl || !this.ctrl.isPurging) return;
      if (!updateTrashProgressUI(this.modalEl, this.ctrl)) {
        this.render();
      }
    }

    render() {
      if (!this.modalEl) return;
      const dialog = this.modalEl.querySelector('.rgi-modal-trash');
      if (!dialog) return;
      dialog.textContent = '';

      const ctrl = this.ctrl;
      const st = ctrl.store.state;
      const total = ctrl.getTotalCount();
      const policy = ctrl.getPolicy();

      dialog.appendChild(this._buildHeader(total, policy));

      if (ctrl.isPurging) {
        dialog.appendChild(buildTrashProgressBox(ctrl, () => this.render()));
        return;
      }

      if (total === 0) {
        dialog.appendChild(buildTrashEmptyState(ctrl, policy));
      } else {
        const { listEl, hasUnloaded } = buildTrashItemList(ctrl, st, policy);
        dialog.appendChild(listEl);
        if (hasUnloaded) {
          dialog.appendChild(buildTrashUnloadedHint(() => this.render()));
        }
      }

      dialog.appendChild(this._buildFooter(st, total));
    }

    _buildHeader(total, policy) {
      const ctrl = this.ctrl;
      const policySelect = el(
        'select',
        {
          className: 'rgi-trash-policy-select',
          attrs: { 'aria-label': 'Auto-purge schedule', disabled: ctrl.isPurging },
          events: {
            change: async (e) => {
              const nextPolicy = e.target.value;
              const updated = await root.settings.save({ trashAutoPurge: nextPolicy });
              ctrl.updateSettings(updated);
              showToast(`Trash auto-purge set to: ${ctrl.getPolicyLabel(nextPolicy)}.`, 'info', 2800);
            },
          },
        },
        [
          el('option', { text: 'Auto-purge: 30 min', attrs: { value: '30m' } }),
          el('option', { text: 'Auto-purge: 1 hour', attrs: { value: '1h' } }),
          el('option', { text: 'Auto-purge: 1 day', attrs: { value: '1d' } }),
          el('option', { text: 'Purge: Manual', attrs: { value: 'manual' } }),
        ]
      );
      policySelect.value = policy;

      return buildModalHeader({
        titleId: 'rgi-trash-modal-title',
        title: total > 0 ? `Trash (${total})` : 'Trash',
        icon: UI_ICONS.trashOutline,
        badgeVariant: total > 0 ? 'danger' : 'neutral',
        rightSlot: policySelect,
        onClose: () => {
          if (!this.ctrl.isPurging) this.close();
        },
        closeDisabled: ctrl.isPurging,
      });
    }

    _buildFooter(st, total) {
      const leftBtns = total > 0
        ? [
            el(
              'button',
              {
                className: 'rgi-btn rgi-btn-secondary',
                attrs: { type: 'button' },
                events: { click: () => this.ctrl.restoreAll() },
              },
              [svgIcon(UI_ICONS.restore, 15), el('span', { text: 'Restore all' })]
            ),
          ]
        : [];

      const rightBtns = [
        el('button', {
          className: 'rgi-btn rgi-btn-secondary',
          text: 'Close',
          attrs: { type: 'button' },
          events: { click: () => this.close() },
        }),
      ];

      if (total > 0) {
        const emptyLabel = el('span', {
          text: this.confirmingEmpty ? `Confirm purge (${total})?` : `Empty trash (${total})`,
        });
        const emptyBtn = el(
          'button',
          {
            className: 'rgi-btn rgi-btn-danger',
            attrs: {
              type: 'button',
              title: this.confirmingEmpty
                ? 'Click again to permanently delete all items in Trash'
                : 'Empty trash permanently',
            },
            events: {
              click: () => {
                if (!this.confirmingEmpty) {
                  this.confirmingEmpty = true;
                  emptyLabel.textContent = `Confirm purge (${total})?`;
                  emptyBtn.title = 'Click again to permanently delete all items in Trash';
                  this.confirmEmptyTimer = setTimeout(() => {
                    this._resetEmptyConfirm();
                    if (emptyBtn.isConnected) {
                      emptyLabel.textContent = `Empty trash (${total})`;
                      emptyBtn.title = 'Empty trash permanently';
                    }
                  }, 5000);
                  return;
                }
                this._resetEmptyConfirm();
                this.ctrl.purgeItems({
                  folderIds: st.folders.map((f) => f.id),
                  convKeys: st.conversations.map((c) => c.key),
                });
              },
            },
          },
          [svgIcon(UI_ICONS.trash, 15), emptyLabel]
        );
        rightBtns.push(emptyBtn);
      }

      return el('div', { className: 'rgi-modal-actions rgi-modal-actions-split' }, [
        el('div', { className: 'rgi-modal-actions-left' }, leftBtns),
        el('div', { className: 'rgi-modal-actions-right' }, rightBtns),
      ]);
    }
  }

  root.trash = Object.assign(root.trash || {}, { TrashModal });
})();
```

### File: src/features/trash/purge-runner.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { canonicalKey, isTypingTarget, showToast, log } = root.dom;
  const sel = root.selectors;
  const deleter = root.deleter;

  // Executes manual and scheduled permanent deletions for trashed folders & conversations
  class TrashPurgeRunner {
    constructor(controller) {
      this.ctrl = controller;
      this.isPurging = false;
      this.abortPurge = false;
      this.progress = { completed: 0, total: 0, failed: 0 };
      this.initialTimeout = null;
      this.intervalId = null;
      this._lastUnloadedAutoSig = '';
    }

    startAutoScheduler() {
      this.initialTimeout = setTimeout(() => this.checkAutoPurge(), 2800);
      this.intervalId = setInterval(() => this.checkAutoPurge(), 30000);
    }

    async purgeItems({ folderIds = [], convKeys = [], silentAuto = false }) {
      if (this.isPurging || root.features?.bulkDelete?.isDeleting) {
        return { purgedFolders: 0, purgedConvs: 0, unloaded: 0, failed: 0 };
      }

      const folderSet = new Set(folderIds);
      const convKeySet = new Set(convKeys.map(canonicalKey).filter(Boolean));
      if (folderSet.size === 0 && convKeySet.size === 0) {
        return { purgedFolders: 0, purgedConvs: 0, unloaded: 0, failed: 0 };
      }

      this.isPurging = true;
      this.abortPurge = false;

      const store = this.ctrl.store;
      const purgedFolders = folderSet.size > 0 ? store.removeFolders(folderSet) : 0;
      if (purgedFolders > 0) await store.save();

      const targetConvs = store.state.conversations.filter((c) => convKeySet.has(c.key));
      const liveTargets = [];
      let unloadedCount = 0;

      for (const item of targetConvs) {
        const live = sel.findConversationById(item.id, {
          includeHiddenByFolders: true,
          includeTrashed: true,
        });
        if (live) {
          liveTargets.push({ ...live, _trashKey: item.key });
        } else {
          unloadedCount += 1;
        }
      }

      let purgedConvs = 0;
      let failedCount = 0;
      let cancelled = false;
      let firstErrorReason = '';

      if (liveTargets.length > 0) {
        this.progress = { completed: 0, total: liveTargets.length, failed: 0 };
        if (this.ctrl.modal.isOpen()) this.ctrl.modal.render();

        for (const t of liveTargets) {
          if (t.rowEl && t.rowEl.isConnected) {
            t.rowEl.classList.remove('rgi-row-in-trash-hidden', 'rgi-row-in-folder-hidden');
            t.rowEl.classList.add('rgi-row-pending-delete');
          }
        }

        let deletedSinceSave = 0;
        try {
          const summary = await deleter.deleteConversations(liveTargets, {
            delayMs: this.ctrl.settings.deleteDelayMs,
            shouldAbort: () => this.abortPurge,
            onProgress: (info) => {
              this.progress = {
                completed: info.index,
                total: info.total,
                failed: info.failed,
                etaMs: info.etaMs ?? null,
              };
              if (info.status === 'deleted' && info.current) {
                const delKey = info.current._trashKey || canonicalKey(info.current.id);
                if (delKey) {
                  store.removeConversations(new Set([delKey]));
                  deletedSinceSave += 1;
                  if (deletedSinceSave >= 3) {
                    deletedSinceSave = 0;
                    store.save({ sync: false });
                  }
                }
              }
              if (this.ctrl.modal.isOpen()) this.ctrl.modal.updateProgressUI();
            },
          });

          purgedConvs = summary.succeeded;
          failedCount = summary.failed;
          cancelled = summary.cancelled;
          firstErrorReason = summary.errors?.[0]?.reason || '';

          const deletedKeys = new Set(summary.deletedIds.map(canonicalKey).filter(Boolean));
          if (deletedKeys.size > 0) {
            store.removeConversations(deletedKeys);
            await store.save();
          }
        } finally {
          for (const t of liveTargets) {
            if (t.rowEl && t.rowEl.isConnected) {
              t.rowEl.classList.remove('rgi-row-pending-delete');
            }
          }
        }
      }

      this.isPurging = false;
      this.abortPurge = false;
      this.ctrl.syncUI();
      root.features?.bulkDelete?.scheduleSync?.();
      if (this.ctrl.modal.isOpen()) this.ctrl.modal.render();

      this._notifyOutcome({
        silentAuto,
        cancelled,
        purgedFolders,
        purgedConvs,
        unloadedCount,
        failedCount,
        firstErrorReason,
      });

      return { purgedFolders, purgedConvs, unloaded: unloadedCount, failed: failedCount };
    }

    _notifyOutcome({
      silentAuto,
      cancelled,
      purgedFolders,
      purgedConvs,
      unloadedCount,
      failedCount,
      firstErrorReason = '',
    }) {
      if (silentAuto) {
        const totalAuto = purgedFolders + purgedConvs;
        if (totalAuto > 0) {
          showToast(`Auto-purged ${totalAuto} expired item${totalAuto > 1 ? 's' : ''} from Trash.`, 'info');
        }
        return;
      }

      const parts = [];
      if (purgedFolders > 0) parts.push(`${purgedFolders} folder${purgedFolders > 1 ? 's' : ''}`);
      if (purgedConvs > 0) parts.push(`${purgedConvs} conversation${purgedConvs > 1 ? 's' : ''}`);

      if (cancelled) {
        showToast(
          `Purge stopped${parts.length > 0 ? `: ${parts.join(' and ')} deleted` : ''}.`,
          'info'
        );
      } else if (parts.length > 0 && unloadedCount === 0 && failedCount === 0) {
        showToast(`Permanently deleted ${parts.join(' and ')}.`, 'success');
      } else if (parts.length > 0 || unloadedCount > 0 || failedCount > 0) {
        const notes = [];
        if (unloadedCount > 0) {
          notes.push(`${unloadedCount} older chat${unloadedCount > 1 ? 's' : ''} not loaded in sidebar`);
        }
        if (failedCount > 0) {
          notes.push(firstErrorReason ? `${failedCount} failed: ${firstErrorReason}` : `${failedCount} failed`);
        }
        showToast(
          `${parts.length > 0 ? `Deleted ${parts.join(' and ')}` : 'Nothing purged'}${
            notes.length > 0 ? ` (${notes.join('; ')})` : ''
          }.`,
          failedCount > 0 ? 'error' : 'info',
          6000
        );
      }
    }

    async checkAutoPurge() {
      if (!this.ctrl.isEnabled() || this.isPurging || root.features?.bulkDelete?.isDeleting) return;
      if (document.hidden || document.documentElement.classList.contains('rgi-zen-mode')) return;
      if (isTypingTarget()) return;
      if (sel.getOpenOverlayMenus().length > 0 || sel.getOpenGeminiDialogs().length > 0) return;

      const durationMs = root.settings.TRASH_PURGE_POLICIES[this.ctrl.getPolicy()];
      if (!durationMs) return;

      const { folderIds, convKeys } = this.ctrl.store.getExpired(durationMs);
      if (folderIds.length === 0 && convKeys.length === 0) return;

      const sidebarCount = sel.getConversations({
        excludePinned: false,
        includeHiddenByFolders: true,
        includeTrashed: true,
      }).length;
      const autoSig = `${folderIds.join(',')}|${convKeys.join(',')}|${sidebarCount}`;
      if (folderIds.length === 0 && autoSig === this._lastUnloadedAutoSig) return;

      log('debug', 'Running Trash auto-purge:', { folderIds, convKeys });
      const res = await this.purgeItems({ folderIds, convKeys, silentAuto: true });
      if (res.purgedConvs === 0 && res.unloaded > 0) {
        this._lastUnloadedAutoSig = autoSig;
      } else {
        this._lastUnloadedAutoSig = '';
      }
    }
  }

  root.trash = Object.assign(root.trash || {}, { TrashPurgeRunner });
})();
```

### File: src/features/trash/sidebar-entry.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon, canonicalKey } = root.dom;
  const UI_ICONS = root.icons.UI;
  const sel = root.selectors;
  const { TrashDragDrop } = root.trash;

  class TrashSidebarEntry {
    constructor(controller) {
      this.ctrl = controller;
      this.rowWrapEl = null;
      this._lastRenderSig = null;
      this.dragDrop = new TrashDragDrop(controller);
    }

    initDragListeners() {
      this.dragDrop.init();
    }

    teardown() {
      this._lastRenderSig = null;
      if (this.rowWrapEl && this.rowWrapEl.isConnected) {
        this.rowWrapEl.remove();
      }
      document.querySelectorAll('.rgi-row-in-trash-hidden').forEach((node) => {
        node.classList.remove('rgi-row-in-trash-hidden');
      });
      if (!root.features?.folders?.isEnabled()) {
        document.querySelectorAll('[data-rgi-drag-conv-id]').forEach((node) => {
          delete node.dataset.rgiDragConvId;
          node.removeAttribute('draggable');
        });
      }
    }

    syncTrashedRows(sidebar) {
      const trashedKeys = this.ctrl.store.getTrashedKeySet();
      const all = sel.getConversations({
        excludePinned: false,
        includeHiddenByFolders: true,
        includeTrashed: true,
        sidebarRoot: sidebar,
      });

      const foldersEnabled = Boolean(root.features?.folders?.isEnabled());
      const inSelectionMode = Boolean(root.features?.bulkDelete?.selectionMode);

      for (const conv of all) {
        const isTrashed = trashedKeys.has(canonicalKey(conv.id));
        if (isTrashed && !conv.rowEl.classList.contains('rgi-row-pending-delete')) {
          conv.rowEl.classList.add('rgi-row-in-trash-hidden');
        } else if (!isTrashed) {
          conv.rowEl.classList.remove('rgi-row-in-trash-hidden');
        }

        if (!foldersEnabled) {
          if (!inSelectionMode && !isTrashed) {
            conv.rowEl.dataset.rgiDragConvId = conv.id;
            conv.rowEl.setAttribute('draggable', 'true');
          } else {
            delete conv.rowEl.dataset.rgiDragConvId;
            conv.rowEl.removeAttribute('draggable');
          }
        }
      }
    }

    ensureMounted(sidebar) {
      if (!this.rowWrapEl) {
        this.rowWrapEl = el('div', {
          className: 'rgi-trash-section',
          dataset: { rgiOwned: 'true' },
        });
      }

      const layout = this.ctrl.settings.sidebarLayout || 'folders-trash-recent';
      const anchor = sel.findVerticalSidebarAnchor(sidebar);
      if (!anchor) {
        if (this.rowWrapEl.isConnected) this.rowWrapEl.remove();
        return false;
      }

      const foldersSection = sidebar.querySelector('.rgi-folders-section[data-rgi-owned="true"]');
      let mount = null;

      if (layout === 'folders-recent-trash') {
        const listContainer = sel.findConversationsListContainer(sidebar);
        if (listContainer && listContainer.parentElement === anchor.parent) {
          mount = { parent: anchor.parent, beforeNode: listContainer.nextSibling };
        } else {
          mount = { parent: anchor.parent, beforeNode: null };
        }
      } else if (layout === 'recent-folders-trash') {
        if (foldersSection && foldersSection.parentElement === anchor.parent) {
          mount = { parent: anchor.parent, beforeNode: foldersSection.nextSibling };
        } else {
          mount = { parent: anchor.parent, beforeNode: null };
        }
      } else if (foldersSection && foldersSection.parentElement === anchor.parent) {
        mount = { parent: anchor.parent, beforeNode: foldersSection.nextSibling };
      } else {
        mount = anchor;
      }

      const alreadyInPlace =
        this.rowWrapEl.isConnected &&
        this.rowWrapEl.parentElement === mount.parent &&
        (mount.beforeNode
          ? this.rowWrapEl.nextElementSibling === mount.beforeNode
          : this.rowWrapEl === mount.parent.lastElementChild);

      if (!alreadyInPlace) {
        mount.parent.insertBefore(this.rowWrapEl, mount.beforeNode);
      }
      return true;
    }

    render() {
      if (!this.rowWrapEl) return;

      const total = this.ctrl.getTotalCount();
      const policy = this.ctrl.getPolicy();
      const isOpen = this.ctrl.modal.isOpen();
      const renderSig = `${total}|${policy}|${isOpen ? 1 : 0}`;
      if (this.rowWrapEl.childElementCount > 0 && this._lastRenderSig === renderSig) {
        return;
      }

      const btn = el(
        'button',
        {
          className: `rgi-trash-trigger${total > 0 ? ' rgi-trash-nonempty' : ''}${isOpen ? ' rgi-active' : ''}`,
          attrs: {
            type: 'button',
            'aria-expanded': String(isOpen),
            title:
              total > 0
                ? `Open Trash (${total} item${total > 1 ? 's' : ''} · ${this.ctrl.getPolicyLabel(policy)})`
                : `Trash is empty (Auto-purge: ${this.ctrl.getPolicyLabel(policy)})`,
          },
          events: { click: () => this.ctrl.openModal() },
        },
        [
          svgIcon(total > 0 ? UI_ICONS.trash : UI_ICONS.trashOutline, 15),
          el('span', { className: 'rgi-trash-trigger-label', text: 'Trash' }),
          total > 0
            ? el('span', { className: 'rgi-trash-count-pill', text: String(total) })
            : el('span', {
                className: 'rgi-trash-policy-tag',
                text: policy === 'manual' ? 'Manual' : policy,
              }),
        ]
      );

      this.dragDrop.attachDropTarget(btn);
      this.rowWrapEl.replaceChildren(btn);
      this._lastRenderSig = renderSig;
    }
  }

  root.trash = Object.assign(root.trash || {}, { TrashSidebarEntry });
})();
```

### File: src/features/trash/store.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { canonicalKey, isSafeKey, createSafeMap, log } = root.dom;
  const {
    FOLDER_COLORS,
    sanitizeHexColor,
    sanitizeBadgeStyle,
    sanitizeIconValue,
  } = root.icons;
  const {
    STORAGE_KEYS,
    emptyTrashAccount,
    sanitizeTrashAccount,
    sanitizeAccountsMap,
  } = root.schema;
  const sel = root.selectors;

  const POLICY_LABELS = {
    '30m': '30 min',
    '1h': '1 hour',
    '1d': '1 day',
    manual: 'Manual',
  };

  function formatRemaining(trashedAt, policy) {
    const durationMs = root.settings.TRASH_PURGE_POLICIES[policy];
    if (!durationMs) return 'Manual';
    const rem = trashedAt + durationMs - Date.now();
    if (rem <= 0) return 'Purging soon…';
    const mins = Math.ceil(rem / 60000);
    if (mins < 60) return `${mins}m left`;
    const hours = Math.floor(mins / 60);
    const remMins = mins % 60;
    return remMins > 0 ? `${hours}h ${remMins}m left` : `${hours}h left`;
  }

  class TrashStore {
    constructor() {
      this.allAccountsTrash = createSafeMap();
    }

    get accountKey() {
      return sel.getAccountKey();
    }

    get state() {
      const key = this.accountKey;
      if (!this.allAccountsTrash[key]) {
        this.allAccountsTrash[key] = emptyTrashAccount();
      }
      return this.allAccountsTrash[key];
    }

    getTotalCount() {
      const st = this.state;
      return st.folders.length + st.conversations.length;
    }

    getTrashedKeySet() {
      return new Set(this.state.conversations.map((c) => c.key));
    }

    async load() {
      const api = root.extApi;
      if (!api || !api.storage || !api.storage.local) {
        const init = createSafeMap();
        init[this.accountKey] = emptyTrashAccount();
        this.allAccountsTrash = init;
        return;
      }
      try {
        const res = await api.storage.local.get(STORAGE_KEYS.TRASH);
        const accounts = res?.[STORAGE_KEYS.TRASH]?.accounts;
        this.allAccountsTrash = sanitizeAccountsMap(accounts, sanitizeTrashAccount);
      } catch (err) {
        log('warn', 'Failed to load trash store:', err);
        this.allAccountsTrash = createSafeMap();
      }
    }

    async save(options = {}) {
      const { sync = true } = options;
      const api = root.extApi;
      if (!api || !api.storage || !api.storage.local) return;
      try {
        await api.storage.local.set({
          [STORAGE_KEYS.TRASH]: { accounts: this.allAccountsTrash },
        });
      } catch (err) {
        log('warn', 'Failed to save trash store:', err);
      }
      if (sync && root.syncEngine && typeof root.syncEngine.schedulePush === 'function') {
        root.syncEngine.schedulePush();
      }
    }

    listenToChanges(onChange) {
      const api = root.extApi;
      if (!api || !api.storage || !api.storage.onChanged) return;
      api.storage.onChanged.addListener((changes, areaName) => {
        if (areaName !== 'local') return;
        if (!Object.prototype.hasOwnProperty.call(changes, STORAGE_KEYS.TRASH)) return;
        const accounts = changes[STORAGE_KEYS.TRASH].newValue?.accounts;
        this.allAccountsTrash = sanitizeAccountsMap(accounts, sanitizeTrashAccount);
        if (typeof onChange === 'function') onChange();
      });
    }

    addItems({ conversations = [], folders = [] }) {
      const now = Date.now();
      const existingFolderIds = new Set(this.state.folders.map((f) => f.id));
      const existingConvKeys = new Set(this.state.conversations.map((c) => c.key));

      let addedFolders = 0;
      for (const f of folders) {
        if (!f || !f.id || !isSafeKey(String(f.id)) || existingFolderIds.has(f.id)) continue;
        const id = String(f.id);
        existingFolderIds.add(id);
        this.state.folders.unshift({
          id,
          parentId: f.parentId && isSafeKey(String(f.parentId)) ? String(f.parentId) : null,
          name: String(f.name || 'Folder').trim().slice(0, 60),
          icon: sanitizeIconValue(f.icon || ''),
          badgeStyle: sanitizeBadgeStyle(f.badgeStyle, 'filled'),
          color: sanitizeHexColor(f.color, FOLDER_COLORS[0].hex),
          instructions: typeof f.instructions === 'string' ? f.instructions.slice(0, 4000) : '',
          collapsed: Boolean(f.collapsed),
          createdAt: Number(f.createdAt) || now,
          trashedAt: now,
          updatedAt: now,
        });
        delete this.state.tombstones.folders[id];
        addedFolders += 1;
      }

      let addedConvs = 0;
      for (const c of conversations) {
        const key = canonicalKey(c.key || c.id || c.rawId);
        if (!key || existingConvKeys.has(key)) continue;
        existingConvKeys.add(key);
        const rawId = String(c.rawId || key).replace(/^c_/, '');
        this.state.conversations.unshift({
          key,
          id: c.id || `href:${rawId}`,
          rawId,
          title: (c.title && c.title.trim()) || 'Untitled conversation',
          url: sel.buildConversationUrl(rawId, this.accountKey),
          originalFolderId: c.originalFolderId || null,
          originalFolderName: c.originalFolderName || null,
          trashedAt: now,
          updatedAt: now,
        });
        delete this.state.tombstones.conversations[key];
        addedConvs += 1;
      }

      return { addedFolders, addedConvs };
    }

    takeFolder(folderId) {
      const idx = this.state.folders.findIndex((f) => f.id === folderId);
      if (idx === -1) return null;
      const [taken] = this.state.folders.splice(idx, 1);
      if (isSafeKey(taken.id)) this.state.tombstones.folders[taken.id] = Date.now();
      return taken;
    }

    takeConversation(key) {
      const normKey = canonicalKey(key);
      const idx = this.state.conversations.findIndex((c) => c.key === normKey);
      if (idx === -1) return null;
      const [taken] = this.state.conversations.splice(idx, 1);
      if (taken.key) this.state.tombstones.conversations[taken.key] = Date.now();
      return taken;
    }

    removeFolders(idSet) {
      const now = Date.now();
      const before = this.state.folders.length;
      this.state.folders = this.state.folders.filter((f) => {
        if (idSet.has(f.id)) {
          if (isSafeKey(f.id)) this.state.tombstones.folders[f.id] = now;
          return false;
        }
        return true;
      });
      return before - this.state.folders.length;
    }

    removeConversations(keySet) {
      const now = Date.now();
      const before = this.state.conversations.length;
      this.state.conversations = this.state.conversations.filter((c) => {
        if (keySet.has(c.key)) {
          if (c.key) this.state.tombstones.conversations[c.key] = now;
          return false;
        }
        return true;
      });
      return before - this.state.conversations.length;
    }

    // Sort folders top-down (depth 0 -> 1 -> 2) so nested parent-child links reconnect on restore
    getFoldersTopDown() {
      const folderMap = new Map(this.state.folders.map((f) => [f.id, f]));
      const depthOf = (f) => {
        let d = 0;
        let cur = f;
        const guard = new Set();
        while (cur && cur.parentId && folderMap.has(cur.parentId) && !guard.has(cur.id)) {
          guard.add(cur.id);
          cur = folderMap.get(cur.parentId);
          d += 1;
        }
        return d;
      };
      return this.state.folders
        .slice()
        .sort((a, b) => depthOf(a) - depthOf(b) || (a.createdAt || 0) - (b.createdAt || 0));
    }

    getExpired(durationMs, now = Date.now()) {
      return {
        folderIds: this.state.folders
          .filter((f) => now - f.trashedAt >= durationMs)
          .map((f) => f.id),
        convKeys: this.state.conversations
          .filter((c) => now - c.trashedAt >= durationMs)
          .map((c) => c.key),
      };
    }
  }

  root.trash = Object.assign(root.trash || {}, {
    POLICY_LABELS,
    formatRemaining,
    TrashStore,
  });
})();
```

### File: src/features/usage-limits/controller.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, showToast, log, ensureBottomDock, syncTelemetryDock } = root.dom;
  const sel = root.selectors;
  const {
    isUsagePage, isBgUsageTab, normalizedAccountKey, scrapeUsageFromDoc,
    renderUsageGaugesInto, requestBackgroundUsageRefresh, notifyBackgroundUsageDone,
  } = root.usageLimits;

  const USAGE_STORAGE_KEY = 'regroupini_usage_limits_v1';
  const AUTO_REFRESH_MS = 10 * 60 * 1000;
  const POST_PROMPT_MIN_GAP_MS = 3 * 60 * 1000;
  const MANUAL_COOLDOWN_MS = 15 * 1000;
  const BG_FAILSAFE_MS = 10000;

  const isMobileBrowser = () => /Android|Mobile/i.test(navigator.userAgent || '');

  class UsageLimitsFeature {
    constructor() {
      this.mounted = false;
      this.enabled = true;
      this.pillEl = null;
      this.dataByAccount = Object.create(null);
      this.scrapeTimer = null;
      this.bgFailsafeTimer = null;
      this.scrapeAttempts = 0;
      this.scrapeObserver = null;
      this.lastScrapedSig = null;
      this.pollTimer = null;
      this.appHooksBound = false;
      this.isRefreshing = false;
      this.lastRefreshRequestAt = 0;
      this.postPromptTimer = null;

      this._onStorageChanged = this._onStorageChanged.bind(this);
      this._onVisibilityChange = this._onVisibilityChange.bind(this);
      this._onPromptActivity = this._onPromptActivity.bind(this);
    }

    async init(initialSettings = {}) {
      if (this.mounted) return;
      this.mounted = true;
      this.enabled = initialSettings.showUsageLimits !== false;
      await this._load();
      root.extApi?.storage?.onChanged?.addListener(this._onStorageChanged);
      document.addEventListener('visibilitychange', this._onVisibilityChange);

      if (isUsagePage()) this._startUsageWatcher();
      else { this._ensureAppHooks(); this.render(); }
      log('debug', 'UsageLimitsFeature initialized');
    }

    _ensureAppHooks() {
      if (this.appHooksBound) return;
      this.appHooksBound = true;
      document.addEventListener('keydown', this._onPromptActivity, true);
      if (isMobileBrowser()) return;
      const snap = this._getAccountSnapshot();
      if (!snap || Date.now() - (snap.updatedAt || 0) > AUTO_REFRESH_MS) {
        setTimeout(() => this.refreshInBackground(), 1500);
      }
      this.pollTimer = setInterval(() => {
        if (!document.hidden && this.enabled && !isUsagePage()) {
          const cur = this._getAccountSnapshot();
          if (!cur || Date.now() - (cur.updatedAt || 0) >= AUTO_REFRESH_MS) this.refreshInBackground();
        }
      }, 60 * 1000);
    }

    updateSettings(nextSettings = {}) {
      this.enabled = nextSettings.showUsageLimits !== false;
      this.render();
    }

    onRouteChange() {
      if (isUsagePage()) {
        this.scrapeAttempts = 0;
        this.lastScrapedSig = null;
        this._startUsageWatcher();
      } else {
        this._stopUsageWatcher();
        this._ensureAppHooks();
      }
      this.render();
    }

    _onPromptActivity(event) {
      if (!this.enabled || isUsagePage() || isMobileBrowser()) return;
      if (event.key !== 'Enter' || event.shiftKey || event.ctrlKey || event.metaKey || event.altKey) return;
      const target = event.target;
      if (!(target instanceof Element) || sel.isOwnedByExtension(target)) return;
      const editor = sel.findPromptEditor?.();
      const inEditor = editor ? editor === target || editor.contains(target) : Boolean(target.closest('rich-textarea, [contenteditable="true"], textarea'));
      if (!inEditor) return;

      if (this.postPromptTimer) clearTimeout(this.postPromptTimer);
      this.postPromptTimer = setTimeout(() => {
        this.postPromptTimer = null;
        const cur = this._getAccountSnapshot();
        if (!cur || Date.now() - (cur.updatedAt || 0) >= POST_PROMPT_MIN_GAP_MS) this.refreshInBackground();
      }, 6000);
    }

    async _onVisibilityChange() {
      if (document.hidden) return;
      if (isUsagePage()) this._tryScrapeNow();
      else { await this._load(); this.render(); }
    }

    async _load() {
      try {
        const res = await root.extApi?.storage?.local?.get(USAGE_STORAGE_KEY);
        const raw = res?.[USAGE_STORAGE_KEY];
        if (raw && typeof raw === 'object') this.dataByAccount = Object.assign(Object.create(null), raw);
      } catch { /* ignore */ }
    }

    async _saveSnapshot(snapshot) {
      this.dataByAccount[normalizedAccountKey()] = snapshot;
      try {
        await root.extApi?.storage?.local?.set({ [USAGE_STORAGE_KEY]: { ...this.dataByAccount } });
      } catch { /* ignore */ }
    }

    _getAccountSnapshot() { return this.dataByAccount[normalizedAccountKey()] || null; }

    _onStorageChanged(changes, areaName) {
      if (areaName !== 'local' || !Object.prototype.hasOwnProperty.call(changes, USAGE_STORAGE_KEY)) return;
      const next = changes[USAGE_STORAGE_KEY]?.newValue;
      if (next && typeof next === 'object') {
        this.dataByAccount = Object.assign(Object.create(null), next);
        this.isRefreshing = false;
        this.render();
      }
    }

    _startUsageWatcher() {
      this._stopUsageWatcher();
      this._scheduleScrape();
      if (isBgUsageTab()) {
        this.bgFailsafeTimer = setTimeout(() => { this._stopUsageWatcher(); notifyBackgroundUsageDone(); }, BG_FAILSAFE_MS);
      }
      if (typeof MutationObserver !== 'undefined' && document.body) {
        this.scrapeObserver = new MutationObserver(() => this._scheduleScrape());
        this.scrapeObserver.observe(document.body, { childList: true, subtree: true, characterData: true });
      }
    }

    _stopUsageWatcher() {
      if (this.scrapeTimer) clearTimeout(this.scrapeTimer);
      if (this.bgFailsafeTimer) clearTimeout(this.bgFailsafeTimer);
      this.scrapeTimer = null;
      this.bgFailsafeTimer = null;
      if (this.scrapeObserver) this.scrapeObserver.disconnect();
      this.scrapeObserver = null;
    }

    _scheduleScrape() {
      if (this.scrapeTimer) clearTimeout(this.scrapeTimer);
      this.scrapeTimer = setTimeout(() => { this.scrapeTimer = null; this._tryScrapeNow(); }, 350);
    }

    async _tryScrapeNow() {
      if (!isUsagePage()) return;
      const snapshot = scrapeUsageFromDoc(document);
      if (snapshot) {
        const sig = `${snapshot.currentPct}|${snapshot.weeklyPct}|${snapshot.currentReset}|${snapshot.weeklyReset}`;
        await this._saveSnapshot(snapshot);
        this._stopUsageWatcher();
        if (isBgUsageTab()) { notifyBackgroundUsageDone(); return; }
        if (sig !== this.lastScrapedSig) {
          this.lastScrapedSig = sig;
          const parts = [];
          if (snapshot.currentPct !== null) parts.push(`5h: ${snapshot.currentPct}%`);
          if (snapshot.weeklyPct !== null) parts.push(`7d: ${snapshot.weeklyPct}%`);
          showToast(`Groupir synced usage (${parts.join(' · ')})`, 'success', 3000);
        }
        return;
      }
      this.scrapeAttempts += 1;
      if (this.scrapeAttempts < 24) this._scheduleScrape();
      else if (isBgUsageTab()) { this._stopUsageWatcher(); notifyBackgroundUsageDone(); }
    }

    async refreshInBackground({ force = false } = {}) {
      if (!this.enabled || isUsagePage() || this.isRefreshing) return;
      if (!force && Date.now() - this.lastRefreshRequestAt < MANUAL_COOLDOWN_MS) return;
      this.isRefreshing = true;
      this.lastRefreshRequestAt = Date.now();
      const ok = await requestBackgroundUsageRefresh();
      setTimeout(() => { this.isRefreshing = false; }, ok ? 10000 : 2000);
    }

    render() {
      if (!this.enabled || !sel.isGeminiAppPage() || isUsagePage()) {
        if (this.pillEl && this.pillEl.isConnected) this.pillEl.hidden = true;
        syncTelemetryDock();
        return;
      }
      if (!this.pillEl) {
        this.pillEl = el('button', {
          className: 'rgi-usage-pill',
          dataset: { rgiOwned: 'true' },
          attrs: { type: 'button', 'aria-label': 'Gemini usage limits (click to refresh)' },
          events: {
            click: (e) => {
              if (e.shiftKey) {
                window.open(`https://gemini.google.com${sel.getAccountPrefix()}/usage`, '_blank', 'noopener,noreferrer');
                return;
              }
              this.refreshInBackground({ force: true });
            },
          },
        });
      }
      renderUsageGaugesInto(this.pillEl, this._getAccountSnapshot());
      const slot = ensureBottomDock()?.usageSlot;
      if (slot && this.pillEl.parentElement !== slot) slot.appendChild(this.pillEl);
      this.pillEl.hidden = false;
      syncTelemetryDock();
    }
  }

  root.features = root.features || {};
  root.features.usageLimits = new UsageLimitsFeature();
})();
```

### File: src/features/usage-limits/scraper.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el } = root.dom;
  const sel = root.selectors;

  const USAGE_PATH_RE = /^(?:\/u\/\d+)?\/usage(?:\/|$)/i;

  function isUsagePage(urlString = window.location.href) {
    try {
      const url = new URL(urlString);
      return url.hostname === 'gemini.google.com' && USAGE_PATH_RE.test(url.pathname || '');
    } catch {
      return false;
    }
  }

  function normalizedAccountKey() {
    const k = sel.getAccountKey();
    return k === 'u/0' ? 'default' : k || 'default';
  }

  function collectVisibleText(node, chunks = []) {
    if (!node) return chunks;
    if (node.nodeType === Node.TEXT_NODE) {
      const val = node.nodeValue ? node.nodeValue.trim() : '';
      if (val) chunks.push(val);
      return chunks;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return chunks;
    const tag = node.tagName;
    if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT') return chunks;
    if (node.shadowRoot) {
      for (const child of node.shadowRoot.childNodes) collectVisibleText(child, chunks);
    }
    for (const child of node.childNodes) collectVisibleText(child, chunks);
    return chunks;
  }

  const RESET_RE =
    /(?:r[eé]initialisation|resets?|resetting|zur[uü]ckgesetzt|restablece|ripristina|redefine|リセット|重置|초기화)[^\n]{0,70}/i;
  const CURRENT_HEADING_RE =
    /(?:utilisation\s+actuelle|current\s+usage|uso\s+actual|aktuelle\s+nutzung|utilizzo\s+attuale|uso\s+atual|現在の使用量|当前使用|현재\s*사용)/i;
  const WEEKLY_HEADING_RE =
    /(?:limite\s+hebdomadaire|weekly\s+limit|l[ií]mite\s+semanal|w[oö]chentliches\s+limit|limite\s+settimanale|週間の上限|每周限额|주간\s*한도)/i;
  const STOP_WEEKLY_RE =
    /(?:param[eè]tres|usage\s+settings|profitez|get\s+up\s+to|configuraci[oó]n|einstellungen|impostazioni|設定)/i;

  function extractSectionMetric(fullText, headingRe, stopRe) {
    const match = headingRe.exec(fullText);
    if (!match) return null;
    let slice = fullText.slice(match.index, match.index + 600);
    if (stopRe) {
      const rest = slice.slice(match[0].length);
      const stop = stopRe.exec(rest);
      if (stop) slice = slice.slice(0, match[0].length + stop.index);
    }
    const pctMatch = slice.match(/(\d{1,3})\s*%/);
    if (!pctMatch) return null;
    const pct = Math.max(0, Math.min(100, Number(pctMatch[1])));
    const resetMatch = slice.match(RESET_RE);
    const resetText = resetMatch ? resetMatch[0].replace(/\s+/g, ' ').trim() : '';
    return { pct, resetText };
  }

  function parseUsageText(text) {
    if (!text) return null;
    let current = extractSectionMetric(text, CURRENT_HEADING_RE, WEEKLY_HEADING_RE);
    let weekly = extractSectionMetric(text, WEEKLY_HEADING_RE, STOP_WEEKLY_RE);

    if (!current && !weekly) {
      const pctMatches = Array.from(
        text.matchAll(/(\d{1,3})\s*%\s*(?:utilis[eé](?:\(s\))?|used|usado|genutzt|usato|使用済み|已使用|사용)/gi)
      );
      const resetMatches = Array.from(text.matchAll(new RegExp(RESET_RE.source, 'gi')));
      if (pctMatches.length > 0) {
        current = {
          pct: Math.max(0, Math.min(100, Number(pctMatches[0][1]))),
          resetText: resetMatches[0] ? resetMatches[0][0].replace(/\s+/g, ' ').trim() : '',
        };
      }
      if (pctMatches.length > 1) {
        weekly = {
          pct: Math.max(0, Math.min(100, Number(pctMatches[1][1]))),
          resetText: resetMatches[1] ? resetMatches[1][0].replace(/\s+/g, ' ').trim() : '',
        };
      }
    }

    if (!current && !weekly) return null;
    return {
      currentPct: current ? current.pct : null,
      currentReset: current ? current.resetText : '',
      weeklyPct: weekly ? weekly.pct : null,
      weeklyReset: weekly ? weekly.resetText : '',
      updatedAt: Date.now(),
    };
  }

  function scrapeFromProgressBars(doc) {
    const bars = Array.from(doc.querySelectorAll?.('[role="progressbar"][aria-valuenow]') || []);
    const values = [];
    for (const bar of bars) {
      const raw = Number(bar.getAttribute('aria-valuenow'));
      const max = Number(bar.getAttribute('aria-valuemax')) || 100;
      if (Number.isFinite(raw) && max > 0) {
        values.push(Math.max(0, Math.min(100, Math.round((raw / max) * 100))));
      }
    }
    if (values.length === 0) return null;
    return {
      currentPct: values[0],
      currentReset: '',
      weeklyPct: values.length > 1 ? values[1] : null,
      weeklyReset: '',
      updatedAt: Date.now(),
    };
  }

  function scrapeUsageFromDoc(doc = document) {
    if (!doc?.body) return null;
    const inner = doc.body.innerText || '';
    const fromInner = parseUsageText(inner);
    if (fromInner) return fromInner;
    const fromTree = parseUsageText(collectVisibleText(doc.body).join('\n'));
    if (fromTree) return fromTree;
    return scrapeFromProgressBars(doc);
  }

  function formatAge(ts) {
    if (!ts) return '';
    const mins = Math.max(0, Math.round((Date.now() - ts) / 60000));
    if (mins < 1) return 'just now';
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.round(mins / 60);
    return hrs < 24 ? `${hrs}h ago` : `${Math.round(hrs / 24)}d ago`;
  }

  function isBgUsageTab() {
    return isUsagePage() && window.location.hash === '#rgi-bg-usage';
  }

  function renderUsageGaugesInto(pillEl, snap) {
    pillEl.classList.remove('rgi-usage-empty');
    if (!snap || (snap.currentPct === null && snap.weeklyPct === null)) {
      pillEl.classList.add('rgi-usage-empty');
      pillEl.textContent = 'Usage ↻';
      pillEl.title = 'Click to sync your 5h & weekly limits (Shift+Click: open /usage)';
      return;
    }
    const frag = document.createDocumentFragment();
    const tipLines = [];
    const addGauge = (shortLbl, longLbl, pct, resetText) => {
      if (pct === null) return;
      const levelClass = pct >= 90 ? ' rgi-usage-danger' : pct >= 70 ? ' rgi-usage-warn' : '';
      frag.appendChild(
        el('span', { className: 'rgi-usage-row' }, [
          el('span', { className: 'rgi-usage-lbl', text: shortLbl }),
          el('span', { className: 'rgi-usage-track' }, [
            el('span', {
              className: `rgi-usage-fill${levelClass}`,
              style: { width: `${Math.max(0, Math.min(100, pct))}%` },
            }),
          ]),
          el('span', { className: 'rgi-usage-pct', text: `${pct}%` }),
        ])
      );
      tipLines.push(`${longLbl}: ${pct}% used (${100 - pct}% left)${resetText ? ` · ${resetText}` : ''}`);
    };
    addGauge('5h', 'Current (5h)', snap.currentPct, snap.currentReset);
    addGauge('7d', 'Weekly', snap.weeklyPct, snap.weeklyReset);
    tipLines.push(`Updated ${formatAge(snap.updatedAt)} · Click to refresh (Shift+Click: open /usage)`);
    pillEl.replaceChildren(frag);
    pillEl.title = tipLines.join('\n');
  }

  root.usageLimits = Object.assign(root.usageLimits || {}, {
    isUsagePage,
    isBgUsageTab,
    normalizedAccountKey,
    parseUsageText,
    scrapeUsageFromDoc,
    formatAge,
    renderUsageGaugesInto,
  });
})();
```

### File: src/features/usage-limits/silent-refresh.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const sel = root.selectors;

  async function requestBackgroundUsageRefresh() {
    const api = root.extApi;
    if (!api?.runtime?.sendMessage) return false;
    try {
      const res = await api.runtime.sendMessage({
        type: 'RGI_USAGE_BG_REFRESH',
        prefix: sel.getAccountPrefix(),
      });
      return Boolean(res?.ok);
    } catch {
      return false;
    }
  }

  function notifyBackgroundUsageDone() {
    const api = root.extApi;
    if (!api?.runtime?.sendMessage) return;
    try {
      api.runtime.sendMessage({ type: 'RGI_USAGE_BG_DONE' }).catch?.(() => {});
    } catch {
      // Ignore messaging error
    }
  }

  root.usageLimits = Object.assign(root.usageLimits || {}, {
    requestBackgroundUsageRefresh,
    notifyBackgroundUsageDone,
  });
})();
```

### File: src/gemini/conversation-extract.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { normalizeText } = root.dom;
  const { isOwnedByExtension, getMatIconName, extractCleanText } = root.selectors;

  const PINNED_HEADER_RE =
    /^(épinglées?|épinglés?|pinned|pinned\s+chats?|fijados?|fissati|fixados?|angeheftet|固定)$/i;
  const PIN_ICON_NAMES = new Set(['push_pin', 'keep', 'keep_filled', 'pin']);

  let fallbackIdSeq = 0;

  function extractConversationId(linkEl, rowEl) {
    const anchor =
      (linkEl && linkEl.tagName === 'A' ? linkEl : null) ||
      linkEl?.querySelector?.('a[href*="/app/"], a[href*="/gem/"]') ||
      rowEl?.querySelector?.('a[href*="/app/"], a[href*="/gem/"]');
    const href = anchor?.getAttribute('href') || '';
    const hrefMatch =
      href.match(/\/app\/([a-zA-Z0-9_-]{4,})/) ||
      href.match(/\/gem\/[a-zA-Z0-9_-]{2,}\/([a-zA-Z0-9_-]{4,})/);
    if (hrefMatch) {
      return { id: `href:${hrefMatch[1]}`, source: 'href', rawId: hrefMatch[1], href };
    }

    const jslogTargets = [linkEl, rowEl, linkEl?.closest?.('[jslog]')];
    for (const target of jslogTargets) {
      const jslog = target?.getAttribute?.('jslog');
      if (!jslog) continue;
      const m = jslog.match(/(?:["'\[\s,:])(c_[a-zA-Z0-9_-]{6,})/);
      if (m) {
        return { id: `jslog:${m[1]}`, source: 'jslog', rawId: m[1] };
      }
    }

    for (const target of [linkEl, rowEl]) {
      if (!target) continue;
      const explicit =
        target.getAttribute('data-conversation-id') ||
        target.getAttribute('data-chat-id') ||
        target.getAttribute('data-thread-id');
      if (explicit) {
        return { id: `attr:${explicit}`, source: 'attr', rawId: explicit };
      }
    }

    const host = rowEl || linkEl;
    if (host) {
      if (!host.dataset.rgiFallbackId) {
        fallbackIdSeq += 1;
        host.dataset.rgiFallbackId = `dom:${fallbackIdSeq}`;
      }
      return { id: host.dataset.rgiFallbackId, source: 'dom', rawId: host.dataset.rgiFallbackId };
    }

    fallbackIdSeq += 1;
    return { id: `dom:${fallbackIdSeq}`, source: 'dom', rawId: `dom:${fallbackIdSeq}` };
  }

  function isPinnedConversation(rowEl, linkEl) {
    const targets = [rowEl, linkEl].filter(Boolean);

    for (const node of targets) {
      const cls = typeof node.className === 'string' ? node.className : '';
      if (/\bpinned\b/i.test(cls)) return true;
      if (node.getAttribute('data-pinned') === 'true') return true;
      const testId = node.getAttribute('data-test-id') || '';
      if (/pinned/i.test(testId)) return true;
    }

    if (rowEl && rowEl.closest('[data-test-id*="pinned" i], .pinned-conversations, .pinned-section')) {
      return true;
    }

    const searchRoot = rowEl || linkEl;
    if (searchRoot) {
      if (searchRoot.querySelector('[data-test-id="pin-icon"], [data-test-id="pinned-icon"], .pinned-icon, .pin-icon')) {
        return true;
      }
      const icons = searchRoot.querySelectorAll('mat-icon, [fonticon], [data-mat-icon-name]');
      for (const icon of icons) {
        if (isOwnedByExtension(icon)) continue;
        if (icon.closest('button[data-test-id="actions-menu-button"], .conversation-actions-container')) {
          continue;
        }
        const iconName = getMatIconName(icon);
        if (PIN_ICON_NAMES.has(iconName) || /épingl|pinned/i.test(iconName)) {
          return true;
        }
      }
    }

    const section = rowEl?.closest?.('conversations-list, section, .conversations-section');
    if (section) {
      const heading = section.querySelector(':scope > .title, :scope > h1, :scope > h2, :scope > h3, :scope > [data-test-id*="title"]');
      if (heading && !isOwnedByExtension(heading)) {
        const txt = normalizeText(extractCleanText(heading));
        if (PINNED_HEADER_RE.test(txt)) return true;
      }
    }

    return false;
  }

  function extractConversationTitle(rowEl, linkEl) {
    const titleSelectors = [
      '.conversation-title',
      '[data-test-id="conversation-title"]',
      '.gds-label-l',
      '.gds-body-m',
      '.title',
    ];
    for (const rootEl of [linkEl, rowEl]) {
      if (!rootEl) continue;
      for (const sel of titleSelectors) {
        const node = rootEl.querySelector(sel);
        if (!node || isOwnedByExtension(node)) continue;
        const text = extractCleanText(node);
        if (text) return text;
      }
    }

    const cleanLinkText = extractCleanText(linkEl);
    if (cleanLinkText) return cleanLinkText;

    const aria = linkEl?.getAttribute?.('aria-label') || linkEl?.getAttribute?.('title');
    if (aria && aria.trim()) return aria.trim();

    return 'Untitled conversation';
  }

  root.selectors = Object.assign(root.selectors || {}, {
    extractConversationId,
    isPinnedConversation,
    extractConversationTitle,
  });
})();
```

### File: src/gemini/conversations.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { normalizeText, isAttachedAndDisplayed } = root.dom;
  const {
    isOwnedByExtension,
    buildConversationUrl,
    getMatIconName,
    findSidebarRoot,
    extractConversationId,
    isPinnedConversation,
    extractConversationTitle,
  } = root.selectors;

  const ACTION_ARIA_RE =
    /(plus d['’]?options|autres options|options|menu|actions|more options|more actions|more)/i;
  const MORE_ICON_NAMES = new Set(['more_vert', 'more_horiz', 'more']);

  function findActionsMenuButton(rowEl, linkEl) {
    const scopes = [rowEl];
    if (rowEl && rowEl.parentElement) {
      const siblingConvs = rowEl.parentElement.querySelectorAll('[data-test-id="conversation"]');
      if (siblingConvs.length === 1) {
        scopes.push(rowEl.parentElement);
      }
    }

    for (const scope of scopes) {
      if (!scope || !scope.isConnected) continue;

      const byTestIdBtn = scope.querySelector(
        'button[data-test-id="actions-menu-button"], [data-test-id="actions-menu-button"] button'
      );
      if (byTestIdBtn && !isOwnedByExtension(byTestIdBtn)) return byTestIdBtn;

      const byClass = scope.querySelector(
        'button.mat-mdc-menu-trigger[aria-haspopup="menu"], button[aria-haspopup="menu"], button.conversation-actions-menu-button, .conversation-actions-container button'
      );
      if (byClass && !isOwnedByExtension(byClass)) return byClass;

      const wrapperTestId = scope.querySelector('[data-test-id="actions-menu-button"]');
      if (wrapperTestId && !isOwnedByExtension(wrapperTestId)) {
        const innerBtn =
          wrapperTestId.tagName === 'BUTTON' ? wrapperTestId : wrapperTestId.querySelector('button');
        return innerBtn && !isOwnedByExtension(innerBtn) ? innerBtn : wrapperTestId;
      }

      const buttons = scope.querySelectorAll('button');
      for (const btn of buttons) {
        if (isOwnedByExtension(btn)) continue;
        if (btn === linkEl) continue;
        if (btn.getAttribute('aria-haspopup') === 'menu') return btn;

        const icon = btn.querySelector('mat-icon, [fonticon], [data-mat-icon-name]');
        if (icon && MORE_ICON_NAMES.has(getMatIconName(icon))) return btn;

        const aria = normalizeText(btn.getAttribute('aria-label') || btn.getAttribute('title') || '');
        if (aria && ACTION_ARIA_RE.test(aria)) return btn;
      }
    }

    return null;
  }

  function resolveSingleRowContainer(linkEl, itemSelector) {
    const preferred = linkEl.closest(
      '.conversation-items-container, gem-nav-list-item, [data-test-id="conversation-item"], li'
    );
    if (preferred && !isOwnedByExtension(preferred)) {
      if (preferred.querySelectorAll(itemSelector).length === 1) {
        return preferred;
      }
    }
    const parent = linkEl.parentElement;
    if (
      parent &&
      !isOwnedByExtension(parent) &&
      !parent.matches('conversations-list, [data-test-id="all-conversations"], .conversations-container, ul, ol')
    ) {
      if (
        parent.querySelectorAll(itemSelector).length === 1 &&
        parent.querySelector(
          'button[data-test-id="actions-menu-button"], [data-test-id="actions-menu-button"], button[aria-haspopup="menu"], .conversation-actions-container'
        )
      ) {
        return parent;
      }
    }
    return linkEl;
  }

  function getConversations(options = {}) {
    const {
      excludePinned = false,
      includeHiddenByFolders = false,
      includeTrashed = false,
      includeActionsBtn = false,
      sidebarRoot = findSidebarRoot(),
    } = options;
    if (!sidebarRoot) return [];

    const seenRows = new Set();
    const results = [];

    const addItem = (rowEl, linkEl) => {
      if (!rowEl || !linkEl) return;
      if (isOwnedByExtension(rowEl) || isOwnedByExtension(linkEl)) return;
      if (seenRows.has(rowEl)) return;

      const hiddenByFolder = rowEl.classList.contains('rgi-row-in-folder-hidden');
      const hiddenByTrash = rowEl.classList.contains('rgi-row-in-trash-hidden');
      if (!hiddenByFolder && !hiddenByTrash && !isAttachedAndDisplayed(rowEl)) return;
      if (hiddenByFolder && !includeHiddenByFolders) return;
      if (hiddenByTrash && !includeTrashed) return;

      seenRows.add(rowEl);
      const idInfo = extractConversationId(linkEl, rowEl);
      const pinned = isPinnedConversation(rowEl, linkEl);
      if (excludePinned && pinned) return;

      results.push({
        id: idInfo.id,
        idSource: idInfo.source,
        rawId: idInfo.rawId,
        url:
          idInfo.href ||
          (idInfo.source === 'href' || idInfo.source === 'jslog' ? buildConversationUrl(idInfo.rawId) : null),
        title: extractConversationTitle(rowEl, linkEl),
        rowEl,
        linkEl,
        isPinned: pinned,
        hiddenByFolder,
        hiddenByTrash,
        actionsBtn: includeActionsBtn ? findActionsMenuButton(rowEl, linkEl) : null,
      });
    };

    const testIdItems = sidebarRoot.querySelectorAll('[data-test-id="conversation"]');
    if (testIdItems.length > 0) {
      for (const convEl of testIdItems) {
        addItem(resolveSingleRowContainer(convEl, '[data-test-id="conversation"]'), convEl);
      }
      return results;
    }

    const rowContainers = sidebarRoot.querySelectorAll('.conversation-items-container');
    if (rowContainers.length > 0) {
      for (const rowEl of rowContainers) {
        if (rowEl.querySelector('.conversation-items-container')) continue;
        const linkEl = rowEl.querySelector('a[href*="/app/"], .conversation, [role="button"]') || rowEl;
        addItem(rowEl, linkEl);
      }
      return results;
    }

    const anchors = sidebarRoot.querySelectorAll('a[href*="/app/"], a[href*="/gem/"]');
    for (const anchor of anchors) {
      const href = anchor.getAttribute('href') || '';
      if (!/\/(?:app|gem\/[a-zA-Z0-9_-]{2,})\/[a-zA-Z0-9_-]{4,}/.test(href)) continue;
      addItem(resolveSingleRowContainer(anchor, 'a[href*="/app/"], a[href*="/gem/"]'), anchor);
    }

    return results;
  }

  function findConversationById(targetId, options = {}) {
    const { includeHiddenByFolders = false, includeTrashed = false } = options;
    const all = getConversations({
      excludePinned: false,
      includeHiddenByFolders,
      includeTrashed,
      includeActionsBtn: true,
    });
    const direct = all.find((item) => item.id === targetId);
    if (direct) return direct;

    const normalizedTarget = String(targetId || '').replace(/^(href:|jslog:c_|jslog:|attr:)/, '');
    if (!normalizedTarget) return null;
    return (
      all.find((item) => String(item.rawId || '').replace(/^c_/, '') === normalizedTarget) || null
    );
  }

  root.selectors = Object.assign(root.selectors || {}, {
    getConversations,
    findConversationById,
    findActionsMenuButton,
  });
})();
```

### File: src/gemini/deleter-stealth.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { sleep, waitFor, simulateHover, robustClick, log } = root.dom;
  const sel = root.selectors;

  let snackbarSuppressTimer = null;

  function enableStealthMode() {
    if (snackbarSuppressTimer) {
      clearTimeout(snackbarSuppressTimer);
      snackbarSuppressTimer = null;
    }
    root.isBulkOperationActive = true;
    document.documentElement.classList.add('rgi-stealth-deleting');
    document.documentElement.classList.add('rgi-suppress-gemini-snackbars');
  }

  function disableStealthMode() {
    root.isBulkOperationActive = false;
    document.documentElement.classList.remove('rgi-stealth-deleting');
    if (snackbarSuppressTimer) {
      clearTimeout(snackbarSuppressTimer);
    }
    snackbarSuppressTimer = setTimeout(() => {
      document.documentElement.classList.remove('rgi-suppress-gemini-snackbars');
      snackbarSuppressTimer = null;
    }, 3000);
  }

  async function dismissStrayOverlays() {
    const hasOverlay =
      sel.getOpenOverlayMenus().length > 0 || sel.getOpenGeminiDialogs().length > 0;
    if (!hasOverlay) return;

    document.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', keyCode: 27, bubbles: true })
    );
    document.dispatchEvent(
      new KeyboardEvent('keyup', { key: 'Escape', code: 'Escape', keyCode: 27, bubbles: true })
    );

    const backdrop = document.querySelector(
      '.cdk-overlay-backdrop.cdk-overlay-backdrop-showing'
    );
    if (backdrop && !sel.isOwnedByExtension(backdrop)) {
      backdrop.click();
    }

    await waitFor(
      () => sel.getOpenOverlayMenus().length === 0 && sel.getOpenGeminiDialogs().length === 0,
      { timeoutMs: 1000, intervalMs: 50 }
    );
  }

  function resolveLiveConversation(target) {
    const byId = sel.findConversationById(target.id, {
      includeHiddenByFolders: true,
      includeTrashed: true,
    });
    if (byId) return byId;

    if (target.rowEl && target.rowEl.isConnected) {
      const all = sel.getConversations({
        excludePinned: false,
        includeHiddenByFolders: true,
        includeTrashed: true,
      });
      const matchingRow = all.find((c) => c.rowEl === target.rowEl);
      if (matchingRow && matchingRow.title === target.title) {
        return matchingRow;
      }
    }

    return null;
  }

  async function deleteSingleConversation(target, options = {}) {
    const { shouldAbort = () => false } = options;

    if (shouldAbort()) return { ok: false, cancelled: true, reason: 'Cancelled by user' };

    await dismissStrayOverlays();

    const live = resolveLiveConversation(target);
    if (!live) {
      return { ok: false, reason: 'Conversation not found in sidebar (already deleted or unloaded).' };
    }

    const { rowEl, linkEl } = live;
    const scroller = sel.findScrollableHistoryContainer();
    const savedScrollTop = scroller ? scroller.scrollTop : null;
    let didScroll = false;

    try {
      rowEl.classList.add('rgi-force-actions');
      await sleep(50);

      let actionsBtn = sel.findActionsMenuButton(rowEl, linkEl);

      if (!actionsBtn) {
        simulateHover([rowEl, linkEl]);
        actionsBtn = await waitFor(
          () => {
            simulateHover([rowEl, linkEl]);
            return sel.findActionsMenuButton(rowEl, linkEl);
          },
          { timeoutMs: 240, intervalMs: 35, shouldAbort }
        );
      }

      if (!actionsBtn && !shouldAbort()) {
        didScroll = true;
        rowEl.scrollIntoView({ block: 'center', behavior: 'instant' });
        await sleep(40);
        simulateHover([rowEl, linkEl]);
        actionsBtn = await waitFor(
          () => {
            simulateHover([rowEl, linkEl]);
            return sel.findActionsMenuButton(rowEl, linkEl);
          },
          { timeoutMs: 1100, intervalMs: 45, shouldAbort }
        );
      }

      if (shouldAbort()) return { ok: false, cancelled: true, reason: 'Cancelled by user' };

      if (!actionsBtn) {
        return { ok: false, reason: 'Options menu button ("…") not found for this conversation.' };
      }

      actionsBtn.click();

      let deleteItem = await waitFor(() => sel.findDeleteMenuItem(), {
        timeoutMs: 1100,
        intervalMs: 35,
        shouldAbort,
      });

      if (!deleteItem && !shouldAbort() && actionsBtn.isConnected) {
        log('debug', 'Retrying actions menu click for:', live.title);
        didScroll = true;
        rowEl.scrollIntoView({ block: 'center', behavior: 'instant' });
        await sleep(80);
        simulateHover([rowEl, linkEl, actionsBtn]);
        robustClick(actionsBtn);
        deleteItem = await waitFor(() => sel.findDeleteMenuItem(), {
          timeoutMs: 1600,
          intervalMs: 40,
          shouldAbort,
        });
      }

      if (shouldAbort()) {
        await dismissStrayOverlays();
        return { ok: false, cancelled: true, reason: 'Cancelled by user' };
      }

      if (!deleteItem) {
        const openCount = sel.getOpenOverlayMenus().length;
        await dismissStrayOverlays();
        return {
          ok: false,
          reason:
            openCount > 0
              ? '"Delete" option not found in open menu.'
              : 'Options menu ("…") did not open.',
        };
      }

      const dialogsBeforeClick = new Set(sel.getOpenGeminiDialogs());
      robustClick(deleteItem);

      const confirmOrGone = await waitFor(
        () => {
          const confirmBtn = sel.findConfirmDeleteButton({ ignoredDialogs: dialogsBeforeClick });
          if (confirmBtn) return { type: 'confirm', btn: confirmBtn };
          if (!rowEl.isConnected) return { type: 'gone' };
          return null;
        },
        { timeoutMs: 2500, intervalMs: 35, shouldAbort }
      );

      if (shouldAbort()) {
        await dismissStrayOverlays();
        return { ok: false, cancelled: true, reason: 'Cancelled by user' };
      }

      if (!confirmOrGone) {
        await dismissStrayOverlays();
        return { ok: false, reason: 'Delete confirmation dialog not found.' };
      }

      if (confirmOrGone.type === 'confirm') {
        robustClick(confirmOrGone.btn);

        const removed = await waitFor(
          () => {
            if (sel.getOpenGeminiDialogs().length > 0) return false;
            return (
              !rowEl.isConnected ||
              !sel.findConversationById(live.id, { includeHiddenByFolders: true, includeTrashed: true })
            );
          },
          { timeoutMs: 4000, intervalMs: 50, shouldAbort }
        );

        if (!removed && !shouldAbort()) {
          const stillThere = Boolean(
            sel.findConversationById(live.id, { includeHiddenByFolders: true, includeTrashed: true })
          );
          if (stillThere) {
            await dismissStrayOverlays();
            return {
              ok: false,
              reason: 'Conversation still present after confirmation.',
            };
          }
        }
      }

      return { ok: true };
    } catch (err) {
      log('error', 'Error deleting conversation:', err?.message || 'Unexpected error');
      log('debug', 'Failed conversation target:', live.id, err);
      await dismissStrayOverlays();
      return {
        ok: false,
        reason: err?.message || 'Unexpected error while deleting.',
      };
    } finally {
      if (rowEl && rowEl.isConnected) {
        rowEl.classList.remove('rgi-force-actions');
      }
      if (didScroll && scroller && savedScrollTop !== null && scroller.isConnected) {
        scroller.scrollTop = savedScrollTop;
      }
    }
  }

  root.deleterStealth = {
    enableStealthMode,
    disableStealthMode,
    dismissStrayOverlays,
    deleteSingleConversation,
  };
})();
```

### File: src/gemini/deleter.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { sleep, waitFor, isVisible } = root.dom;
  const sel = root.selectors;
  const {
    enableStealthMode,
    disableStealthMode,
    dismissStrayOverlays,
    deleteSingleConversation,
  } = root.deleterStealth;

  function findSidebarToggleButton() {
    const direct = document.querySelector(
      'button[data-test-id="side-nav-menu-button"], button[aria-label*="main menu" i], button[aria-label*="menu principal" i], button[aria-label*="toggle navigation" i]'
    );
    if (direct && !sel.isOwnedByExtension(direct) && isVisible(direct)) return direct;
    for (const btn of document.querySelectorAll('button')) {
      if (sel.isOwnedByExtension(btn) || !isVisible(btn)) continue;
      const icon = btn.querySelector('mat-icon, [fonticon], [data-mat-icon-name]');
      if (icon && sel.getMatIconName(icon) === 'menu') return btn;
    }
    return null;
  }

  async function ensureSidebarExpanded() {
    const isExpanded = () => {
      const sb = sel.findSidebarRoot();
      if (!sb) return false;
      const r = sb.getBoundingClientRect();
      return r.width >= 150 && r.right > 50;
    };
    if (isExpanded()) return { openedByUs: false, toggleBtn: null };

    const toggleBtn = findSidebarToggleButton();
    if (!toggleBtn) return { openedByUs: false, toggleBtn: null };
    toggleBtn.click();
    await waitFor(isExpanded, { timeoutMs: 900, intervalMs: 50 });
    await sleep(140);
    return { openedByUs: true, toggleBtn };
  }

  async function sleepAbortable(ms, shouldAbort) {
    const step = 50;
    let remaining = ms;
    while (remaining > 0) {
      if (shouldAbort && shouldAbort()) return false;
      await sleep(Math.min(step, remaining));
      remaining -= step;
    }
    return !(shouldAbort && shouldAbort());
  }

  async function deleteConversations(targets, options = {}) {
    const {
      delayMs = 450,
      onProgress = () => {},
      shouldAbort = () => false,
      isPaused = () => false,
    } = options;

    const total = targets.length;
    const summary = {
      total,
      succeeded: 0,
      failed: 0,
      cancelled: false,
      deletedIds: [],
      errors: [],
    };

    const sidebarGuard = await ensureSidebarExpanded();
    enableStealthMode();
    let activeElapsedMs = 0;

    try {
      for (let i = 0; i < total; i += 1) {
        while (isPaused() && !shouldAbort()) {
          await sleep(80);
        }
        if (shouldAbort()) {
          summary.cancelled = true;
          break;
        }

        const target = targets[i];
        const avgMs = i > 0 ? activeElapsedMs / i : 0;
        const etaBefore = i > 0 ? Math.round(avgMs * (total - i)) : null;

        onProgress({
          index: i,
          total,
          current: target,
          succeeded: summary.succeeded,
          failed: summary.failed,
          etaMs: etaBefore,
          status: 'deleting',
        });

        const itemStart = Date.now();
        const result = await deleteSingleConversation(target, { shouldAbort });
        activeElapsedMs += Date.now() - itemStart;

        if (result.cancelled) {
          summary.cancelled = true;
          break;
        }

        if (result.ok) {
          summary.succeeded += 1;
          summary.deletedIds.push(target.id);
        } else {
          summary.failed += 1;
          summary.errors.push({
            id: target.id,
            title: target.title,
            reason: result.reason || 'Unknown error',
          });
        }

        const completed = i + 1;
        const remaining = total - completed;
        const avgWithDelay = activeElapsedMs / completed + (remaining > 0 ? delayMs : 0);
        const etaAfter = remaining > 0 ? Math.round(avgWithDelay * remaining) : 0;

        onProgress({
          index: completed,
          total,
          current: target,
          succeeded: summary.succeeded,
          failed: summary.failed,
          etaMs: etaAfter,
          status: result.ok ? 'deleted' : 'failed',
        });

        if (i < total - 1) {
          const keepGoing = await sleepAbortable(delayMs, shouldAbort);
          if (!keepGoing) {
            summary.cancelled = true;
            break;
          }
          await sleep(0);
        }
      }

      await dismissStrayOverlays();
      await sleep(120);
    } finally {
      disableStealthMode();
      if (sidebarGuard.openedByUs && sidebarGuard.toggleBtn?.isConnected) {
        try {
          sidebarGuard.toggleBtn.click();
        } catch {
          // Ignore restore failure
        }
      }
    }

    return summary;
  }

  root.deleter = {
    deleteSingleConversation,
    deleteConversations,
    dismissStrayOverlays,
  };
})();
```

### File: src/gemini/dom-to-markdown.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { isOwnedByExtension } = root.selectors;

  const SKIP_TAGS = new Set([
    'BUTTON',
    'SVG',
    'MAT-ICON',
    'SCRIPT',
    'STYLE',
    'NOSCRIPT',
    'TEMPLATE',
    'MAT-RIPPLE',
  ]);

  const SKIP_SELECTOR =
    '[data-rgi-owned="true"], [aria-hidden="true"], .code-block-decoration, .buttons, .response-footer, .action-buttons, .feedback-buttons, .tts-button, .source-inline-chip-container, model-thoughts, .thoughts-container';

  function detectCodeLanguage(node) {
    const codeEl = node.matches('code') ? node : node.querySelector('code');
    const cls = `${node.className || ''} ${codeEl?.className || ''}`;
    const langMatch = cls.match(/\blanguage-([a-z0-9_+#.-]+)\b/i);
    if (langMatch) return langMatch[1].toLowerCase();

    const block = node.closest('code-block, .code-block');
    if (block) {
      const header = block.querySelector('.code-block-decoration span, .header-label, [data-test-id="code-language"]');
      const label = (header?.textContent || '').trim().toLowerCase();
      if (label && /^[a-z0-9_+#.-]{1,20}$/.test(label)) return label;
    }
    return '';
  }

  function serializeTable(tableEl) {
    const rows = Array.from(
      tableEl.querySelectorAll(':scope > thead > tr, :scope > tbody > tr, :scope > tfoot > tr, :scope > tr')
    );
    const finalRows = rows.length > 0 ? rows : Array.from(tableEl.querySelectorAll('tr'));
    if (finalRows.length === 0) return '';
    const matrix = finalRows.map((tr) =>
      Array.from(tr.children)
        .filter((c) => c.tagName === 'TH' || c.tagName === 'TD')
        .map((cell) =>
          serializeChildren(cell, { inline: true }).replace(/\|/g, '\\|').replace(/\s+/g, ' ').trim()
        )
    );
    const colCount = Math.max(...matrix.map((r) => r.length), 0);
    if (colCount === 0) return '';
    const pad = (row) => Array.from({ length: colCount }, (_, i) => row[i] || '');
    const header = pad(matrix[0]);
    const sep = header.map(() => '---');
    const body = matrix.slice(1).map(pad);
    const lines = [
      `| ${header.join(' | ')} |`,
      `| ${sep.join(' | ')} |`,
      ...body.map((r) => `| ${r.join(' | ')} |`),
    ];
    return `\n\n${lines.join('\n')}\n\n`;
  }

  function serializeList(listEl, ordered, depth) {
    const items = Array.from(listEl.children).filter((c) => c.tagName === 'LI');
    if (items.length === 0) return '';
    const indent = '  '.repeat(depth);
    const lines = items.map((li, idx) => {
      const marker = ordered ? `${idx + 1}. ` : '- ';
      const ownParts = [];
      const nestedParts = [];
      for (const child of li.childNodes) {
        if (child.nodeType === Node.ELEMENT_NODE && (child.tagName === 'UL' || child.tagName === 'OL')) {
          const sub = serializeList(child, child.tagName === 'OL', depth + 1).replace(/^\n+|\n+$/g, '');
          if (sub) nestedParts.push(sub);
        } else {
          ownParts.push(serializeNode(child, { listDepth: depth + 1 }));
        }
      }
      const ownText = ownParts.join('').trim().replace(/\n{2,}/g, `\n${indent}  `);
      const firstLine = `${indent}${marker}${ownText}`;
      return nestedParts.length > 0 ? `${firstLine}\n${nestedParts.join('\n')}` : firstLine;
    });
    return `\n\n${lines.join('\n')}\n\n`;
  }

  function extractMathTex(node) {
    if (!node || !node.matches) return null;
    if (node.hasAttribute('data-math')) {
      const tex = (node.getAttribute('data-math') || '').trim();
      if (!tex) return null;
      const isDisplay = node.classList?.contains('math-block') || node.tagName === 'DIV';
      return isDisplay ? `\n\n$$\n${tex}\n$$\n\n` : `$${tex}$`;
    }
    if (node.classList?.contains('katex-display') || node.classList?.contains('katex')) {
      const ann = node.querySelector('annotation[encoding="application/x-tex"], annotation');
      const tex = (ann?.textContent || '').trim();
      if (!tex) return null;
      const isDisplay = node.classList.contains('katex-display') || Boolean(node.closest('.katex-display'));
      return isDisplay ? `\n\n$$\n${tex}\n$$\n\n` : `$${tex}$`;
    }
    return null;
  }

  function computeSafeFence(rawCode) {
    const matches = rawCode.match(/`{3,}/g) || [];
    const maxRun = matches.reduce((m, s) => Math.max(m, s.length), 2);
    return '`'.repeat(maxRun + 1);
  }

  function serializeNode(node, ctx = {}) {
    if (!node) return '';
    if (node.nodeType === Node.TEXT_NODE) return node.nodeValue || '';
    if (node.nodeType !== Node.ELEMENT_NODE) return '';
    if (SKIP_TAGS.has(node.tagName) || isOwnedByExtension(node)) return '';
    if (node.matches && node.matches(SKIP_SELECTOR)) return '';

    const mathMd = extractMathTex(node);
    if (mathMd !== null) return mathMd;

    const tag = node.tagName;

    if (tag === 'PRE') {
      const codeEl = node.querySelector('code') || node;
      const rawCode = (codeEl.textContent || '').replace(/\r\n/g, '\n').replace(/\n+$/, '');
      const lang = detectCodeLanguage(node);
      const fence = computeSafeFence(rawCode);
      return `\n\n${fence}${lang}\n${rawCode}\n${fence}\n\n`;
    }

    if (tag === 'CODE') {
      if (node.closest('pre')) return node.textContent || '';
      const raw = (node.textContent || '').replace(/\r?\n/g, ' ');
      return raw.includes('`') ? `\`\` ${raw} \`\`` : `\`${raw}\``;
    }

    if (/^H[1-6]$/.test(tag)) {
      const level = Number(tag[1]);
      const text = serializeChildren(node, { inline: true }).trim();
      return text ? `\n\n${'#'.repeat(level)} ${text}\n\n` : '';
    }

    if (tag === 'BR') return '\n';
    if (tag === 'HR') return '\n\n---\n\n';
    if (tag === 'STRONG' || tag === 'B') {
      const inner = serializeChildren(node, ctx).trim();
      return inner ? `**${inner}**` : '';
    }
    if (tag === 'EM' || tag === 'I') {
      const inner = serializeChildren(node, ctx).trim();
      return inner ? `*${inner}*` : '';
    }
    if (tag === 'DEL' || tag === 'S') {
      const inner = serializeChildren(node, ctx).trim();
      return inner ? `~~${inner}~~` : '';
    }
    if (tag === 'IMG') {
      const alt = (node.getAttribute('alt') || '').trim();
      const src = (node.getAttribute('src') || '').trim();
      return /^https?:\/\//i.test(src) ? `![${alt}](${src})` : alt;
    }
    if (tag === 'A') {
      const inner = serializeChildren(node, { inline: true }).trim();
      const href = node.getAttribute('href') || '';
      return inner && /^https?:\/\//i.test(href) ? `[${inner}](${href})` : inner;
    }
    if (tag === 'BLOCKQUOTE') {
      const inner = serializeChildren(node, ctx).trim();
      if (!inner) return '';
      return `\n\n${inner.split('\n').map((line) => `> ${line}`).join('\n')}\n\n`;
    }
    if (tag === 'UL') return serializeList(node, false, ctx.listDepth || 0);
    if (tag === 'OL') return serializeList(node, true, ctx.listDepth || 0);
    if (tag === 'TABLE') return serializeTable(node);
    if (tag === 'P') {
      const inner = serializeChildren(node, ctx).trim();
      return inner ? `\n\n${inner}\n\n` : '';
    }

    const inner = serializeChildren(node, ctx);
    if (tag === 'DIV' && !ctx.inline && inner.trim()) return `${inner}\n`;
    return inner;
  }

  function serializeChildren(parent, ctx = {}) {
    let out = '';
    for (const child of parent.childNodes) {
      out += serializeNode(child, ctx);
    }
    return out;
  }

  function domToMarkdown(rootEl) {
    if (!rootEl) return '';
    return String(serializeNode(rootEl, {}) || '')
      .replace(/\r\n/g, '\n')
      .replace(/[ \t]+\n/g, '\n')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
  }

  root.selectors = Object.assign(root.selectors || {}, { domToMarkdown });
})();
```

### File: src/gemini/file-attach.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { sleep, waitFor, normalizeText, isVisible, robustClick, log } = root.dom;
  const sel = root.selectors;
  const { REMOVE_CHIP_KEYWORDS } = root.githubImport;

  function findPromptDropZone() {
    const xapZone = document.querySelector('[xapfileselectordropzone], [class*="dropzone"], [class*="drop-zone"]');
    if (xapZone && !sel.isOwnedByExtension(xapZone)) return xapZone;
    const editor = sel.findPromptEditor();
    if (!editor) return null;
    return (
      editor.closest('input-area-v2, .input-area, .text-input-field, form, [class*="input-area"]') ||
      editor.parentElement ||
      editor
    );
  }

  function findAttachedFileChips(matchFragment = '') {
    const frag = normalizeText(matchFragment);
    const scope = findPromptDropZone();
    if (!scope) return [];

    const candidates = scope.querySelectorAll(
      'file-preview, uploader-file-preview, [class*="file-preview"], [class*="attachment"], mat-chip, mat-chip-row'
    );
    const hits = [];
    for (const node of candidates) {
      if (sel.isOwnedByExtension(node) || !isVisible(node)) continue;
      const text = normalizeText(
        `${node.textContent || ''} ${node.getAttribute('aria-label') || ''} ${node.getAttribute('title') || ''}`
      );
      if (!text) continue;
      if (!frag || text.includes(frag)) hits.push(node);
    }
    return hits;
  }

  async function removePreviousFileChips(matchName) {
    const frag = normalizeText(String(matchName || '').replace(/\.md$/i, ''));
    if (!frag) return 0;
    const chips = findAttachedFileChips(frag);
    let removed = 0;

    for (const chip of chips) {
      if (!chip.isConnected) continue;
      const btns = Array.from(chip.querySelectorAll('button, [role="button"]'));
      const removeBtn = btns.find((btn) => {
        if (!isVisible(btn)) return false;
        const label = normalizeText(
          `${btn.getAttribute('aria-label') || ''} ${btn.getAttribute('mattooltip') || ''} ${btn.textContent || ''}`
        );
        if (REMOVE_CHIP_KEYWORDS.some((kw) => label.includes(kw))) return true;
        const iconName = sel.getMatIconName(btn.querySelector('mat-icon'));
        return iconName === 'close' || iconName === 'cancel' || iconName === 'delete';
      });
      if (removeBtn) {
        robustClick(removeBtn);
        await waitFor(() => !chip.isConnected, { timeoutMs: 1000, intervalMs: 50 });
        removed += 1;
      }
    }
    return removed;
  }

  const MAX_CHUNK_BYTES = 130 * 1024; // Stay safely below Gemini's ~150 KB per-file truncation cap

  function utf8Len(str) {
    return new TextEncoder().encode(String(str || '')).length;
  }

  function splitMarkdownIntoChunks(filename, content, maxBytes = MAX_CHUNK_BYTES) {
    const text = String(content || '');
    if (utf8Len(text) <= maxBytes) {
      return [{ filename, content: text }];
    }

    const dotIdx = filename.lastIndexOf('.');
    const stem = dotIdx > 0 ? filename.slice(0, dotIdx) : filename;
    const ext = dotIdx > 0 ? filename.slice(dotIdx) : '.md';

    const splitLargeSection = (sec) => {
      if (utf8Len(sec) <= maxBytes) return [sec];
      const parts = [];
      let buf = '', bufBytes = 0;
      for (const line of sec.split('\n')) {
        const next = buf ? `\n${line}` : line, nb = utf8Len(next);
        if (buf && bufBytes + nb > maxBytes) { parts.push(buf); buf = line; bufBytes = utf8Len(line); }
        else { buf += next; bufBytes += nb; }
      }
      if (buf) parts.push(buf);
      return parts;
    };
    const sections = text.split(/\n(?=### File: )/).flatMap(splitLargeSection);
    const rawChunks = [];
    let current = '', currentBytes = 0;
    for (const sec of sections) {
      const piece = current ? `\n${sec}` : sec, pieceBytes = utf8Len(piece);
      if (current && currentBytes + pieceBytes > maxBytes) {
        rawChunks.push(current.trimEnd() + '\n');
        current = sec;
        currentBytes = utf8Len(sec);
      } else { current += piece; currentBytes += pieceBytes; }
    }
    if (current.trim()) rawChunks.push(current.trimEnd() + '\n');

    const total = rawChunks.length;
    return rawChunks.map((body, idx) => {
      const partNum = idx + 1;
      const prefix = idx === 0 ? '' : `# ${stem} (Part ${partNum}/${total})\n\n`;
      return {
        filename: `${stem}-${partNum}${ext}`,
        content: `${prefix}${body}`,
      };
    });
  }

  function buildPageFilesDataTransfer(files, mimeType) {
    const pageWin = window.wrappedJSObject || window;
    const FileCtor = pageWin.File || File;
    const DtCtor = pageWin.DataTransfer || DataTransfer;
    const dt = new DtCtor();
    const now = Date.now();
    for (const entry of files) {
      const parts = typeof cloneInto === 'function' ? cloneInto([entry.content], pageWin) : [entry.content];
      const opts =
        typeof cloneInto === 'function'
          ? cloneInto({ type: mimeType, lastModified: now }, pageWin)
          : { type: mimeType, lastModified: now };
      dt.items.add(new FileCtor(parts, entry.filename, opts));
    }
    return { pageWin, dt };
  }

  function dispatchPageEvent(target, type, kind, { pageWin, dt }) {
    const rawTarget = target.wrappedJSObject || target;
    const EventCtor = kind === 'paste' ? pageWin.ClipboardEvent || ClipboardEvent : pageWin.DragEvent || DragEvent;
    const init = pageWin.Object ? new pageWin.Object() : {};
    init.bubbles = true;
    init.cancelable = true;
    if (kind === 'paste') {
      init.clipboardData = dt;
    } else {
      init.dataTransfer = dt;
    }
    rawTarget.dispatchEvent(new EventCtor(type, init));
  }

  function tryFileInputAttach({ pageWin, dt }) {
    const inputs = Array.from(document.querySelectorAll('input[type="file"]')).filter((inp) => {
      if (sel.isOwnedByExtension(inp) || inp.disabled) return false;
      const accept = String(inp.getAttribute('accept') || '').trim().toLowerCase();
      if (accept && /^(?:image|audio|video)\//i.test(accept) && !accept.includes('text') && !accept.includes('.md') && !accept.includes('*/*')) {
        return false;
      }
      return true;
    });
    const EventCtor = pageWin.Event || Event;
    for (const input of inputs) {
      try {
        const rawInput = input.wrappedJSObject || input;
        rawInput.files = dt.files;
        const evInit = pageWin.Object ? new pageWin.Object() : {};
        evInit.bubbles = true;
        rawInput.dispatchEvent(new EventCtor('input', evInit));
        rawInput.dispatchEvent(new EventCtor('change', evInit));
        return true;
      } catch {
        // Try next input
      }
    }
    return false;
  }

  async function waitForAttachedChip(filename, beforeAnyCount, timeoutMs = 2000) {
    const baseFrag = normalizeText(filename.replace(/\.md$/i, '')).slice(0, 10);
    return waitFor(
      () => {
        if (baseFrag && findAttachedFileChips(baseFrag).length > 0) return true;
        if (findAttachedFileChips('').length > beforeAnyCount) return true;
        return false;
      },
      { timeoutMs, intervalMs: 70 }
    );
  }

  async function attachTextFileToPrompt({ filename, content, mimeType = 'text/markdown' }) {
    const editor = sel.findPromptEditor();
    const dropZone = findPromptDropZone();
    if (!editor || !dropZone) {
      return { ok: false, error: 'Could not locate Gemini\'s prompt editor.' };
    }

    const chunks = splitMarkdownIntoChunks(filename, content);

    try {
      await removePreviousFileChips(filename);
      const beforeAnyCount = findAttachedFileChips('').length;
      const firstFile = chunks[0].filename;

      const dropTargets = [dropZone, document.body].filter(Boolean);
      for (const target of dropTargets) {
        const dropBundle = buildPageFilesDataTransfer(chunks, mimeType);
        dispatchPageEvent(target, 'dragenter', 'drop', dropBundle);
        dispatchPageEvent(target, 'dragover', 'drop', dropBundle);
        dispatchPageEvent(target, 'drop', 'drop', dropBundle);
        if (await waitForAttachedChip(firstFile, beforeAnyCount, 1200)) {
          return { ok: true, method: 'drop', fileCount: chunks.length, chunks };
        }
      }

      editor.focus();
      const pasteBundle = buildPageFilesDataTransfer(chunks, mimeType);
      dispatchPageEvent(editor, 'paste', 'paste', pasteBundle);
      if (await waitForAttachedChip(firstFile, beforeAnyCount, 1400)) {
        return { ok: true, method: 'paste', fileCount: chunks.length, chunks };
      }

      const inputBundle = buildPageFilesDataTransfer(chunks, mimeType);
      if (tryFileInputAttach(inputBundle)) {
        await sleep(120);
        if (await waitForAttachedChip(firstFile, beforeAnyCount, 1600)) {
          return { ok: true, method: 'file-input', fileCount: chunks.length, chunks };
        }
      }

      return { ok: false, error: 'Gemini did not accept the attached files.', chunks };
    } catch (err) {
      log('warn', 'Direct Markdown attachment failed:', err);
      return { ok: false, error: err?.message || 'File attachment failed.', chunks };
    }
  }

  root.githubImport = Object.assign(root.githubImport || {}, {
    splitMarkdownIntoChunks,
    attachTextFileToPrompt,
  });
})();
```

### File: src/gemini/github-import.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { sleep, waitFor, normalizeText, isVisible, simulateHover, robustClick, log } = root.dom;
  const sel = root.selectors;
  const {
    MORE_IMPORTS_KEYWORDS,
    IMPORT_CODE_KEYWORDS,
    REMOVE_CHIP_KEYWORDS,
    parseGithubRepoLabel,
    formatImportUrl,
    setNativeInputValue,
    findAttachedGithubChips,
    findUploadMenuButton,
    findMenuItemByKeywords,
    findGithubDialogElements,
  } = root.githubImport;

  async function removeAttachedGithubChips(repoLabel = '') {
    const chips = findAttachedGithubChips(repoLabel);
    let removed = 0;

    for (const chip of chips) {
      if (!chip.isConnected) continue;
      const btns = Array.from(chip.querySelectorAll('button, [role="button"]'));
      const removeBtn = btns.find((btn) => {
        if (!isVisible(btn)) return false;
        const label = normalizeText(
          `${btn.getAttribute('aria-label') || ''} ${btn.getAttribute('mattooltip') || ''} ${btn.textContent || ''}`
        );
        if (REMOVE_CHIP_KEYWORDS.some((kw) => label.includes(kw))) return true;
        const icon = btn.querySelector('mat-icon');
        const iconName = sel.getMatIconName(icon);
        return iconName === 'close' || iconName === 'cancel' || iconName === 'delete';
      });

      if (removeBtn) {
        robustClick(removeBtn);
        await waitFor(() => !chip.isConnected, { timeoutMs: 1200, intervalMs: 50 });
        removed += 1;
      }
    }
    return removed;
  }

  function isSubmitReady(btn) {
    return Boolean(
      btn &&
        btn.isConnected &&
        !btn.disabled &&
        btn.getAttribute('aria-disabled') !== 'true' &&
        !btn.classList.contains('mat-mdc-button-disabled')
    );
  }

  async function runNativeGithubImport({ repoUrl, branch = '' }) {
    const label = parseGithubRepoLabel(repoUrl);
    if (!label) {
      return { ok: false, error: 'Invalid GitHub repository URL.' };
    }

    try {
      await removeAttachedGithubChips(label);

      const uploadBtn = findUploadMenuButton();
      if (!uploadBtn) {
        return { ok: false, error: 'Could not locate Gemini\'s "+" upload button.' };
      }

      robustClick(uploadBtn);

      const firstHit = await waitFor(
        () => {
          const direct = findMenuItemByKeywords(IMPORT_CODE_KEYWORDS);
          if (direct) return { kind: 'direct', el: direct };
          const more = findMenuItemByKeywords(MORE_IMPORTS_KEYWORDS);
          if (more) return { kind: 'more', el: more };
          return null;
        },
        { timeoutMs: 2200, intervalMs: 45 }
      );

      if (!firstHit) {
        return { ok: false, error: 'Could not find "Import code" in Gemini\'s upload menu.' };
      }

      let importItem = firstHit.kind === 'direct' ? firstHit.el : null;
      if (!importItem && firstHit.kind === 'more') {
        simulateHover([firstHit.el]);
        await sleep(80);
        robustClick(firstHit.el);
        importItem = await waitFor(() => findMenuItemByKeywords(IMPORT_CODE_KEYWORDS), {
          timeoutMs: 2200,
          intervalMs: 45,
        });
      }

      if (!importItem) {
        return { ok: false, error: 'Could not find "Import code" inside "More imports" submenu.' };
      }

      robustClick(importItem);

      const dlgParts = await waitFor(() => findGithubDialogElements(), {
        timeoutMs: 3200,
        intervalMs: 50,
      });
      if (!dlgParts) {
        return { ok: false, error: 'Gemini\'s GitHub import dialog did not open.' };
      }

      if (branch && dlgParts.branchInput) {
        setNativeInputValue(dlgParts.urlInput, repoUrl);
        setNativeInputValue(dlgParts.branchInput, branch);
      } else {
        setNativeInputValue(dlgParts.urlInput, formatImportUrl(repoUrl, branch));
      }

      const readyBtn = await waitFor(
        () => {
          const fresh = findGithubDialogElements();
          if (fresh && isSubmitReady(fresh.submitBtn)) return fresh.submitBtn;
          return isSubmitReady(dlgParts.submitBtn) ? dlgParts.submitBtn : null;
        },
        { timeoutMs: 3000, intervalMs: 50 }
      );

      if (!readyBtn) {
        return { ok: false, error: 'Gemini\'s Import button stayed disabled — check the repository URL.' };
      }

      await sleep(140);
      robustClick(readyBtn);

      let closed = await waitFor(() => !dlgParts.dialog.isConnected, {
        timeoutMs: 1200,
        intervalMs: 60,
      });

      if (!closed) {
        const fresh = findGithubDialogElements();
        const retryBtn = fresh?.submitBtn || readyBtn;
        if (retryBtn && retryBtn.isConnected) {
          retryBtn.focus();
          robustClick(retryBtn);
        }
        if (dlgParts.urlInput && dlgParts.urlInput.isConnected) {
          dlgParts.urlInput.dispatchEvent(
            new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', keyCode: 13, bubbles: true })
          );
        }
        closed = await waitFor(() => !dlgParts.dialog.isConnected, {
          timeoutMs: 5000,
          intervalMs: 80,
        });
      }

      if (!closed) {
        return { ok: false, error: 'Gemini\'s Import dialog did not close — click Importer manually.' };
      }

      return { ok: true, label };
    } catch (err) {
      log('warn', 'GitHub refresh automation failed:', err);
      return { ok: false, error: err?.message || 'Unexpected error during GitHub refresh.' };
    }
  }

  root.githubImport = Object.assign(root.githubImport || {}, {
    runNativeGithubImport,
  });
})();
```

### File: src/gemini/github-selectors.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { normalizeText, isVisible } = root.dom;
  const sel = root.selectors;

  const GITHUB_URL_RE = /^https:\/\/github\.com\/([a-zA-Z0-9_.-]+)\/([a-zA-Z0-9_.-]+)(?:\/[^\s]*)?$/i;

  const UPLOAD_BTN_KEYWORDS = [
    'add files',
    'upload',
    'attach',
    'open upload',
    'ajouter des fichiers',
    'importer des fichiers',
    'ouvrir le menu',
    'importer',
    'joindre',
    'ajouter',
  ];

  const MORE_IMPORTS_KEYWORDS = [
    "plus d'importations", 'plus d’importations', 'plus d importations',
    'more imports', 'more uploads', 'more options', 'weitere importe', 'más importaciones', 'altre importazioni',
  ];

  const IMPORT_CODE_KEYWORDS = [
    'import code', 'importer du code', 'github', 'code repository', 'dépôt de code', 'depot de code',
    'code importieren', 'importar código', 'importar codigo', 'importa codice', 'コードをインポート',
  ];

  const IMPORT_CONFIRM_KEYWORDS = [
    'import', 'importer', 'importieren', 'importar', 'importa', 'インポート', 'add', 'ajouter', 'connect', 'connecter',
  ];
  const CANCEL_DIALOG_KEYWORDS = ['cancel', 'annuler', 'abbrechen', 'cancelar', 'annulla', 'キャンセル', 'close', 'fermer'];
  const REMOVE_CHIP_KEYWORDS = [
    'remove', 'delete', 'close', 'clear', 'supprimer', 'retirer', 'fermer', 'entfernen', 'eliminar', 'rimuovi',
  ];

  function parseGithubRepoLabel(url) {
    const m = String(url || '').trim().match(GITHUB_URL_RE);
    return m ? `${m[1]}/${m[2].replace(/\.git$/i, '')}` : '';
  }

  function formatImportUrl(repoUrl, branch = '') {
    const cleanUrl = String(repoUrl || '').trim().replace(/\/+$/, '');
    const cleanBranch = String(branch || '').trim();
    if (!cleanBranch || /\/tree\//i.test(cleanUrl)) return cleanUrl;
    return `${cleanUrl}/tree/${cleanBranch}`;
  }

  function setNativeInputValue(input, value) {
    if (!input || !input.isConnected) return false;
    input.focus();
    const proto =
      input.tagName === 'TEXTAREA'
        ? window.HTMLTextAreaElement?.prototype
        : window.HTMLInputElement?.prototype;
    const descriptor = proto && Object.getOwnPropertyDescriptor(proto, 'value');
    if (descriptor && typeof descriptor.set === 'function') {
      descriptor.set.call(input, value);
    } else {
      input.value = value;
    }
    input.dispatchEvent(new Event('input', { bubbles: true, cancelable: true }));
    input.dispatchEvent(new Event('change', { bubbles: true, cancelable: true }));
    return true;
  }

  function findComposerContainer() {
    const editor = sel.findPromptEditor();
    if (!editor) return null;
    const known = editor.closest(
      'input-area-v2, input-container, .input-area-container, .input-area, [class*="input-area"], form'
    );
    if (known) return known;

    let cur = editor.parentElement;
    for (let i = 0; i < 6 && cur && cur !== document.body; i += 1) {
      if (cur.querySelector('button, [role="button"]')) return cur;
      cur = cur.parentElement;
    }
    return editor.parentElement;
  }

  function findAttachedGithubChips(repoLabel = '') {
    const composer = findComposerContainer();
    if (!composer) return [];
    const normLabel = normalizeText(repoLabel);
    const repoShort = normLabel.includes('/') ? normLabel.split('/')[1] : normLabel;

    const candidates = composer.querySelectorAll(
      'uploader-file-preview, [class*="file-preview"], [class*="code-import"], [class*="github"], [class*="attachment"], [data-test-id*="file"], [data-test-id*="code"], mat-chip-row, mat-chip'
    );

    const matched = [];
    for (const chip of candidates) {
      if (sel.isOwnedByExtension(chip) || !isVisible(chip)) continue;
      const text = normalizeText(chip.textContent || chip.getAttribute('aria-label') || '');
      const hasGithubHint =
        text.includes('github') ||
        text.includes('code') ||
        (normLabel && text.includes(normLabel)) ||
        (repoShort && repoShort.length >= 3 && text.includes(repoShort));
      if (hasGithubHint) matched.push(chip);
    }
    return matched;
  }

  function findUploadMenuButton() {
    const editor = sel.findPromptEditor();
    const composer = findComposerContainer();

    if (composer) {
      const explicit = composer.querySelector(
        'uploader button, [class*="upload"] button, [data-test-id*="upload"] button, button[data-test-id*="upload"], button.upload-card-button'
      );
      if (explicit && !sel.isOwnedByExtension(explicit) && isVisible(explicit)) {
        return explicit;
      }

      const buttons = Array.from(composer.querySelectorAll('button, [role="button"]')).filter(
        (btn) => !sel.isOwnedByExtension(btn) && isVisible(btn)
      );

      for (const btn of buttons) {
        const label = normalizeText(
          `${btn.getAttribute('aria-label') || ''} ${btn.getAttribute('mattooltip') || ''} ${btn.getAttribute('data-test-id') || ''}`
        );
        if (UPLOAD_BTN_KEYWORDS.some((kw) => label.includes(kw))) return btn;
        const icon = btn.querySelector('mat-icon');
        const iconName = sel.getMatIconName(icon);
        if (iconName === 'add' || iconName === 'add_circle' || iconName === 'add_2' || iconName === 'attach_file') {
          return btn;
        }
      }

      if (editor) {
        const edRect = editor.getBoundingClientRect();
        let bestLeftBtn = null;
        let bestDist = Infinity;
        for (const btn of buttons) {
          const r = btn.getBoundingClientRect();
          if (r.width === 0 || r.height === 0 || r.width > 64) continue;
          const isToTheLeft = r.right <= edRect.left + 28;
          const isSameBand = Math.abs(r.top + r.height / 2 - (edRect.top + edRect.height / 2)) < 90;
          if (isToTheLeft && isSameBand) {
            const dist = Math.abs(edRect.left - r.right);
            if (dist < bestDist) {
              bestDist = dist;
              bestLeftBtn = btn;
            }
          }
        }
        if (bestLeftBtn) return bestLeftBtn;
      }
    }

    const globalBtn = document.querySelector(
      'uploader button, [data-test-id="upload-file-button"], button[aria-label*="upload" i], button[aria-label*="importer" i], button[aria-label*="ajouter des fichiers" i]'
    );
    if (globalBtn && !sel.isOwnedByExtension(globalBtn) && isVisible(globalBtn)) {
      return globalBtn;
    }
    return null;
  }

  function findMenuItemByKeywords(keywords) {
    const menus = sel.getOpenOverlayMenus();
    for (const menu of menus) {
      const items = menu.querySelectorAll('button, [role="menuitem"], [role="option"], a, li');
      for (const item of items) {
        if (sel.isOwnedByExtension(item) || !isVisible(item)) continue;
        const text = normalizeText(
          `${item.textContent || ''} ${item.getAttribute('aria-label') || ''} ${item.getAttribute('data-test-id') || ''}`
        );
        if (keywords.some((kw) => text.includes(kw))) return item;
      }
    }
    return null;
  }

  function findGithubDialogElements() {
    const dialogs = sel.getOpenGeminiDialogs();
    for (const dlg of dialogs) {
      const inputs = Array.from(dlg.querySelectorAll('input[type="text"], input[type="url"], input:not([type])')).filter(
        (inp) => !sel.isOwnedByExtension(inp) && isVisible(inp)
      );
      if (inputs.length === 0) continue;

      const urlInput =
        inputs.find((inp) => {
          const hint = normalizeText(
            `${inp.getAttribute('placeholder') || ''} ${inp.getAttribute('aria-label') || ''} ${inp.getAttribute('name') || ''}`
          );
          return hint.includes('github') || hint.includes('url') || hint.includes('repo') || hint.includes('dépôt') || hint.includes('depot');
        }) || inputs[0];

      const branchInput =
        inputs.find((inp) => {
          if (inp === urlInput) return false;
          const hint = normalizeText(
            `${inp.getAttribute('placeholder') || ''} ${inp.getAttribute('aria-label') || ''} ${inp.getAttribute('name') || ''}`
          );
          return hint.includes('branch') || hint.includes('branche');
        }) || null;

      const buttons = Array.from(dlg.querySelectorAll('button, [role="button"]')).filter(
        (btn) => !sel.isOwnedByExtension(btn) && isVisible(btn)
      );
      const submitBtn =
        buttons.find((btn) => btn.getAttribute('type') === 'submit') ||
        buttons.find((btn) => {
          const text = normalizeText(`${btn.textContent || ''} ${btn.getAttribute('aria-label') || ''}`);
          return IMPORT_CONFIRM_KEYWORDS.some((kw) => text === kw || text.startsWith(`${kw} `));
        }) ||
        buttons.filter((btn) => {
          const text = normalizeText(`${btn.textContent || ''} ${btn.getAttribute('aria-label') || ''}`);
          return text && !CANCEL_DIALOG_KEYWORDS.some((kw) => text === kw || text.startsWith(`${kw} `));
        }).slice(-1)[0] ||
        null;

      if (urlInput && submitBtn) {
        return { dialog: dlg, urlInput, branchInput, submitBtn };
      }
    }
    return null;
  }

  root.githubImport = Object.assign(root.githubImport || {}, {
    GITHUB_URL_RE,
    MORE_IMPORTS_KEYWORDS,
    IMPORT_CODE_KEYWORDS,
    REMOVE_CHIP_KEYWORDS,
    parseGithubRepoLabel,
    formatImportUrl,
    setNativeInputValue,
    findAttachedGithubChips,
    findUploadMenuButton,
    findMenuItemByKeywords,
    findGithubDialogElements,
  });
})();
```

### File: src/gemini/overlays.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { normalizeText, isVisible, log } = root.dom;
  const {
    isOwnedByExtension,
    isGeminiAppPage,
    getMatIconName,
    extractCleanText,
    findSidebarRoot,
    findConversationsListContainer,
    findRecentHeader,
    getConversations,
  } = root.selectors;

  const DELETE_EXACT_RE =
    /^(supprimer|delete|löschen|eliminar|elimina|excluir|verwijderen|usuń|удалить|削除|删除|삭제)$/i;
  const DELETE_PREFIX_RE = /^(supprimer|delete|löschen|eliminar|elimina|excluir)\b/i;
  const UNPIN_EXCLUDE_RE = /(épingl|pin|archiv|masquer|hide|renom|rename|partag|share)/i;
  const CONFIRM_DELETE_RE =
    /^(supprimer|delete|confirmer|confirm|oui|yes|löschen|eliminar|elimina|excluir|削除|删除|삭제)$/i;
  const DELETE_DIALOG_CONTEXT_RE =
    /(supprimer|effacer|delete|remove|löschen|eliminar|elimina|excluir|verwijderen|usuń|удалить|削除|删除|삭제)/i;
  const CANCEL_BUTTON_RE =
    /^(annuler|cancel|fermer|close|non|no|abbrechen|cancelar|annulla|キャンセル|取消)$/i;
  const DELETE_ICON_NAMES = new Set(['delete', 'delete_outline', 'delete_forever', 'trash']);

  function getOpenOverlayMenus() {
    const panels = document.querySelectorAll(
      '.cdk-overlay-container .mat-mdc-menu-panel, .cdk-overlay-container [role="menu"], [role="menu"], .mat-mdc-menu-panel'
    );
    const open = [];
    const seen = new Set();
    for (const panel of panels) {
      if (seen.has(panel) || isOwnedByExtension(panel)) continue;
      if (isVisible(panel)) {
        seen.add(panel);
        open.push(panel);
      }
    }
    return open;
  }

  function findDeleteMenuItem() {
    const menus = getOpenOverlayMenus();
    const scopes = [...menus];
    for (const container of document.querySelectorAll('.cdk-overlay-container')) {
      if (!scopes.includes(container)) scopes.push(container);
    }
    try {
      for (const pop of document.querySelectorAll('[popover]:popover-open')) {
        if (!isOwnedByExtension(pop) && !scopes.includes(pop)) scopes.push(pop);
      }
    } catch {
      // :popover-open unsupported in older engines
    }

    for (const scope of scopes) {
      const direct = scope.querySelector(
        '[data-test-id="delete-button"], [data-test-id="delete-conversation-button"]'
      );
      if (direct && !isOwnedByExtension(direct) && isVisible(direct)) {
        const innerBtn = direct.tagName === 'BUTTON' ? direct : direct.querySelector('button');
        return innerBtn && isVisible(innerBtn) ? innerBtn : direct;
      }

      const items = scope.querySelectorAll('[role="menuitem"], button.mat-mdc-menu-item, button, mat-option');

      for (const item of items) {
        if (isOwnedByExtension(item) || !isVisible(item)) continue;
        const icons = item.querySelectorAll('mat-icon, [fonticon], [data-mat-icon-name]');
        for (const icon of icons) {
          if (DELETE_ICON_NAMES.has(getMatIconName(icon))) return item;
        }
      }

      for (const item of items) {
        if (isOwnedByExtension(item) || !isVisible(item)) continue;
        if (DELETE_EXACT_RE.test(normalizeText(extractCleanText(item)))) return item;
      }
      for (const item of items) {
        if (isOwnedByExtension(item) || !isVisible(item)) continue;
        const txt = normalizeText(extractCleanText(item));
        if (DELETE_PREFIX_RE.test(txt) && !UNPIN_EXCLUDE_RE.test(txt)) return item;
      }
    }

    return null;
  }

  function getOpenGeminiDialogs() {
    const nodes = document.querySelectorAll(
      'mat-dialog-container, [role="dialog"], [role="alertdialog"], .cdk-overlay-pane .mat-mdc-dialog-surface, message-dialog'
    );
    const dialogs = [];
    const seen = new Set();
    for (const node of nodes) {
      if (seen.has(node) || isOwnedByExtension(node)) continue;
      if (isVisible(node)) {
        seen.add(node);
        dialogs.push(node);
      }
    }
    return dialogs;
  }

  function findConfirmDeleteButton(options = {}) {
    const { ignoredDialogs = null } = options;
    const dialogs = getOpenGeminiDialogs().filter((d) => !ignoredDialogs || !ignoredDialogs.has(d));
    if (dialogs.length === 0) return null;

    for (const dialog of dialogs) {
      const direct = dialog.querySelector('[data-test-id="confirm-button"]');
      if (direct && !isOwnedByExtension(direct) && isVisible(direct)) {
        const innerBtn = direct.tagName === 'BUTTON' ? direct : direct.querySelector('button');
        return innerBtn && isVisible(innerBtn) ? innerBtn : direct;
      }

      const buttons = Array.from(dialog.querySelectorAll('button')).filter(
        (btn) => !isOwnedByExtension(btn) && isVisible(btn) && !btn.disabled
      );

      for (const btn of buttons) {
        if (btn.getAttribute('data-test-id') === 'cancel-button') continue;
        const txt = normalizeText(extractCleanText(btn) || btn.textContent);
        if (!txt || CANCEL_BUTTON_RE.test(txt)) continue;
        if (CONFIRM_DELETE_RE.test(txt)) return btn;
      }

      if (buttons.length === 2) {
        const dialogText = normalizeText(dialog.textContent || '');
        if (DELETE_DIALOG_CONTEXT_RE.test(dialogText)) {
          const nonCancel = buttons.filter((btn) => {
            const txt = normalizeText(extractCleanText(btn) || btn.textContent);
            return btn.getAttribute('data-test-id') !== 'cancel-button' && !CANCEL_BUTTON_RE.test(txt);
          });
          if (nonCancel.length === 1) return nonCancel[0];
        }
      }
    }

    return null;
  }

  function getDiagnostics() {
    const sidebar = findSidebarRoot();
    const listContainer = findConversationsListContainer(sidebar);
    const header = findRecentHeader(sidebar);
    const all = getConversations({ excludePinned: false, includeHiddenByFolders: true, sidebarRoot: sidebar });
    const pinnedCount = all.filter((c) => c.isPinned).length;
    const diag = {
      isGeminiApp: isGeminiAppPage(),
      hasSidebar: Boolean(sidebar),
      hasListContainer: Boolean(listContainer),
      hasRecentHeader: Boolean(header),
      recentHeaderText: header ? extractCleanText(header) : null,
      totalConversations: all.length,
      pinnedConversations: pinnedCount,
      recentConversations: all.length - pinnedCount,
    };
    log('debug', 'Diagnostics:', diag);
    return diag;
  }

  root.selectors = Object.assign(root.selectors || {}, {
    getOpenOverlayMenus,
    findDeleteMenuItem,
    getOpenGeminiDialogs,
    findConfirmDeleteButton,
    getDiagnostics,
  });
})();
```

### File: src/gemini/prompt-editor.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { normalizeText, isVisible, log } = root.dom;
  const {
    isOwnedByExtension,
    getAccountPrefix,
    getMatIconName,
    extractCleanText,
    findSidebarRoot,
  } = root.selectors;

  const NEW_CHAT_RE =
    /^(nouvelle discussion|nouveau chat|new chat|neuer chat|nuevo chat|nuova chat|novo chat)$/i;
  const NEW_CHAT_ICON_NAMES = new Set(['edit_square', 'chat_add_on', 'add_comment', 'add']);

  function findNewChatButton(sidebarRoot = findSidebarRoot()) {
    const scope = sidebarRoot || document;
    const explicit = scope.querySelector(
      'button[data-test-id="new-chat-button"], a[data-test-id="new-chat-button"], [data-test-id="new-chat-button"] button, [data-test-id="new-chat-button"] a, [data-test-id="new-chat-button"]'
    );
    if (explicit && !isOwnedByExtension(explicit) && isVisible(explicit)) return explicit;

    const prefix = getAccountPrefix();
    const expectedHref = `${prefix}/app`;
    const links = scope.querySelectorAll('a[href]');
    for (const a of links) {
      if (isOwnedByExtension(a) || !isVisible(a)) continue;
      if (a.closest('[data-test-id="conversation"], .conversation-items-container')) continue;
      const href = (a.getAttribute('href') || '').replace(/\?.*$/, '').replace(/\/$/, '');
      if (href === expectedHref || href === '/app') return a;
    }

    const buttons = scope.querySelectorAll('button, a[role="button"]');
    for (const btn of buttons) {
      if (isOwnedByExtension(btn) || !isVisible(btn)) continue;
      if (btn.closest('[data-test-id="conversation"], .conversation-items-container')) continue;
      const label = normalizeText(
        btn.getAttribute('aria-label') || extractCleanText(btn) || btn.textContent
      );
      if (label && NEW_CHAT_RE.test(label)) return btn;
      const icon = btn.querySelector('mat-icon, [fonticon], [data-mat-icon-name]');
      if (icon && NEW_CHAT_ICON_NAMES.has(getMatIconName(icon))) return btn;
    }
    return null;
  }

  function findPromptEditor() {
    const selectors = [
      'rich-textarea .ql-editor[contenteditable="true"]',
      'rich-textarea [contenteditable="true"]',
      '.ql-editor[contenteditable="true"][role="textbox"]',
      'input-area-v2 [contenteditable="true"]',
      '[contenteditable="true"][role="textbox"]',
      'input-area-v2 textarea',
      'main textarea',
    ];
    for (const sel of selectors) {
      const node = document.querySelector(sel);
      if (node && !isOwnedByExtension(node) && isVisible(node)) return node;
    }
    return null;
  }

  function writeEditorContent(editor, text, { replace = false } = {}) {
    if (!editor || !editor.isConnected || !text) return false;
    try {
      editor.focus();

      if (editor.tagName === 'TEXTAREA' || editor.tagName === 'INPUT') {
        const current = editor.value.trim();
        editor.value = replace ? text : current ? `${text}\n\n${current}` : `${text}\n\n`;
        editor.dispatchEvent(new Event('input', { bubbles: true }));
        editor.dispatchEvent(new Event('change', { bubbles: true }));
        editor.setSelectionRange(editor.value.length, editor.value.length);
        return true;
      }

      const existingText = replace ? '' : (editor.textContent || '').trim();
      const lines = String(text).split(/\r?\n/);

      editor.textContent = '';
      editor.classList.remove('ql-blank');

      let lastLine = null;
      for (const line of lines) {
        const p = document.createElement('p');
        if (line.length > 0) {
          p.textContent = line;
        } else {
          p.appendChild(document.createElement('br'));
        }
        editor.appendChild(p);
        lastLine = p;
      }

      let caretLine = lastLine;
      if (!replace) {
        const sep = document.createElement('p');
        sep.appendChild(document.createElement('br'));
        editor.appendChild(sep);
        caretLine = sep;
        if (existingText) {
          const existingP = document.createElement('p');
          existingP.textContent = existingText;
          editor.appendChild(existingP);
          caretLine = existingP;
        }
      }

      editor.dispatchEvent(
        new InputEvent('input', {
          bubbles: true,
          cancelable: true,
          inputType: 'insertText',
          data: text,
        })
      );
      editor.dispatchEvent(new Event('change', { bubbles: true }));

      const selection = window.getSelection();
      if (selection && caretLine) {
        const range = document.createRange();
        range.selectNodeContents(caretLine);
        range.collapse(false);
        selection.removeAllRanges();
        selection.addRange(range);
      }
      return true;
    } catch (err) {
      log('warn', 'Failed to write prompt editor:', err);
      return false;
    }
  }

  function insertTextIntoPromptEditor(editor, text) {
    return writeEditorContent(editor, text, { replace: false });
  }

  function fillPromptEditor(text, { mode = 'replace' } = {}) {
    const editor = findPromptEditor();
    if (!editor) return false;
    return writeEditorContent(editor, text, { replace: mode !== 'prepend' });
  }

  root.selectors = Object.assign(root.selectors || {}, {
    findNewChatButton,
    findPromptEditor,
    insertTextIntoPromptEditor,
    fillPromptEditor,
  });
})();
```

### File: src/gemini/routes.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { normalizeText } = root.dom;

  function isOwnedByExtension(node) {
    if (!node || !node.closest) return false;
    return Boolean(node.closest('[data-rgi-owned="true"]'));
  }

  function isGeminiAppPage(urlString = window.location.href) {
    try {
      const url = new URL(urlString);
      if (url.hostname === 'gemini.google.com') {
        const path = url.pathname || '/';
        if (/^\/(faq|updates|policy|privacy|terms|about)(\/|$)/i.test(path)) {
          return false;
        }
        return true;
      }
      return false;
    } catch {
      return false;
    }
  }

  function getAccountPrefix(urlString = window.location.href) {
    try {
      const url = new URL(urlString);
      const m = url.pathname.match(/^(\/u\/\d+)(?:\/|$)/);
      return m ? m[1] : '';
    } catch {
      return '';
    }
  }

  function getAccountKey(urlString = window.location.href) {
    const prefix = getAccountPrefix(urlString);
    if (!prefix || prefix === '/u/0') return 'default';
    return prefix.slice(1);
  }

  function getCurrentConversationInfo(urlString = window.location.href) {
    try {
      const url = new URL(urlString);
      if (url.hostname !== 'gemini.google.com') return null;
      const appMatch = url.pathname.match(/^(?:\/u\/\d+)?\/app\/([a-zA-Z0-9_-]{4,})(?:\/|$)/);
      const gemMatch = !appMatch
        ? url.pathname.match(/^(?:\/u\/\d+)?\/gem\/([a-zA-Z0-9_-]{2,})\/([a-zA-Z0-9_-]{4,})(?:\/|$)/)
        : null;
      if (!appMatch && !gemMatch) return null;
      const prefix = getAccountPrefix(urlString);
      if (gemMatch) {
        return {
          id: `href:${gemMatch[2]}`,
          rawId: gemMatch[2],
          gemId: gemMatch[1],
          url: `${prefix}/gem/${gemMatch[1]}/${gemMatch[2]}`,
        };
      }
      return {
        id: `href:${appMatch[1]}`,
        rawId: appMatch[1],
        url: `${prefix}/app/${appMatch[1]}`,
      };
    } catch {
      return null;
    }
  }

  const SAFE_RAW_ID_RE = /^[a-zA-Z0-9_-]{4,128}$/;

  function buildConversationUrl(rawId, urlOrAccountKey = window.location.href) {
    let prefix = '';
    if (typeof urlOrAccountKey === 'string' && /^u\/\d+$/.test(urlOrAccountKey)) {
      prefix = `/${urlOrAccountKey}`;
    } else if (urlOrAccountKey !== 'default') {
      prefix = getAccountPrefix(urlOrAccountKey);
    }
    if (!rawId) return `${prefix}/app`;
    const clean = String(rawId).trim().replace(/^c_/, '');
    if (!SAFE_RAW_ID_RE.test(clean)) {
      return `${prefix}/app`;
    }
    return `${prefix}/app/${clean}`;
  }

  function getMatIconName(iconEl) {
    if (!iconEl) return '';
    const fontIcon = iconEl.getAttribute('fonticon');
    if (fontIcon) return normalizeText(fontIcon);
    const dataName = iconEl.getAttribute('data-mat-icon-name');
    if (dataName) return normalizeText(dataName);
    const aria = iconEl.getAttribute('aria-label');
    if (aria) return normalizeText(aria);
    return normalizeText(iconEl.textContent);
  }

  function extractCleanText(element) {
    if (!element) return '';
    const parts = [];
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, {
      acceptNode(textNode) {
        const parent = textNode.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        if (parent.closest('mat-icon, svg, [data-rgi-owned="true"], .rgi-row-check-wrap')) {
          return NodeFilter.FILTER_REJECT;
        }
        const nestedBtn = parent.closest('button');
        if (nestedBtn && nestedBtn !== element && element.contains(nestedBtn)) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      },
    });
    let current = walker.nextNode();
    while (current) {
      const chunk = current.nodeValue.trim();
      if (chunk) parts.push(chunk);
      current = walker.nextNode();
    }
    return parts.join(' ').replace(/\s+/g, ' ').trim();
  }

  root.selectors = Object.assign(root.selectors || {}, {
    isOwnedByExtension,
    isGeminiAppPage,
    getAccountPrefix,
    getAccountKey,
    getCurrentConversationInfo,
    buildConversationUrl,
    getMatIconName,
    extractCleanText,
  });
})();
```

### File: src/gemini/sidebar.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { normalizeText, isVisible } = root.dom;
  const { isOwnedByExtension, extractCleanText } = root.selectors;

  const RECENT_HEADER_RE =
    /^(récentes?|récent|recent|recents|chats?\s+récents?|recent\s+chats?|historique|recientes|recenti|recentes|zuletzt|最近)$/i;

  const LOAD_MORE_RE =
    /^(afficher plus|voir plus|plus|charger plus|show more|load more|more|mehr anzeigen|mostrar más)$/i;

  function findSidebarRoot() {
    const candidates = [
      'bard-sidenav-container bard-sidenav',
      'bard-sidenav',
      'side-navigation-content',
      'mat-sidenav',
      '[data-test-id="side-nav"]',
      'nav[aria-label]',
      '[role="navigation"]',
    ];
    for (const sel of candidates) {
      const nodes = document.querySelectorAll(sel);
      for (const node of nodes) {
        if (isOwnedByExtension(node)) continue;
        if (
          node.querySelector(
            'conversations-list, [data-test-id="all-conversations"], [data-test-id="conversation"], .conversation-items-container, a[href*="/app/"]'
          )
        ) {
          return node;
        }
      }
    }

    const convList = document.querySelector(
      'conversations-list, [data-test-id="all-conversations"], .conversations-container'
    );
    if (convList && !isOwnedByExtension(convList)) {
      return (
        convList.closest('bard-sidenav, side-navigation-content, mat-sidenav, nav, aside') ||
        convList.parentElement ||
        convList
      );
    }

    for (const sel of ['bard-sidenav', 'side-navigation-content', 'mat-sidenav']) {
      const node = document.querySelector(sel);
      if (node && !isOwnedByExtension(node)) return node;
    }
    return null;
  }

  function findConversationsListContainer(sidebarRoot = findSidebarRoot()) {
    const scope = sidebarRoot || document;
    const directSelectors = [
      '[data-test-id="all-conversations"]',
      'conversations-list .conversations-container',
      'conversations-list',
      '.conversations-container',
      '.chat-history-list',
    ];
    for (const sel of directSelectors) {
      const node = scope.querySelector(sel);
      if (node && !isOwnedByExtension(node)) return node;
    }

    const firstConv = scope.querySelector('[data-test-id="conversation"], .conversation-items-container');
    if (firstConv && !isOwnedByExtension(firstConv)) {
      return (
        firstConv.closest('conversations-list, infinite-scroller, [role="list"]') ||
        firstConv.parentElement
      );
    }
    return null;
  }

  function findRecentHeader(sidebarRoot = findSidebarRoot()) {
    if (!sidebarRoot) return null;

    const explicitSelectors = [
      '[data-test-id="conversations-list-title"]',
      '[data-test-id="recent-conversations-title"]',
      'conversations-list .title',
      'conversations-list h1',
      'conversations-list h2',
      'conversations-list h3',
      '.chat-history .title',
      '.chat-history-header',
      '.recent-title',
    ];

    for (const sel of explicitSelectors) {
      const nodes = sidebarRoot.querySelectorAll(sel);
      for (const node of nodes) {
        if (isOwnedByExtension(node)) continue;
        const txt = normalizeText(extractCleanText(node) || node.textContent);
        if (txt && RECENT_HEADER_RE.test(txt)) return node;
      }
    }

    const candidates = sidebarRoot.querySelectorAll('h1, h2, h3, h4, p, span, div');
    for (const node of candidates) {
      if (isOwnedByExtension(node)) continue;
      if (node.closest('a, button, [data-test-id="conversation"], .conversation-items-container')) continue;
      if (node.children.length > 2) continue;
      const txt = normalizeText(extractCleanText(node));
      if (!txt || txt.length > 32) continue;
      if (RECENT_HEADER_RE.test(txt)) return node;
    }

    return null;
  }

  // Ensures injected sidebar blocks never mount inside a horizontal flex shell (like bard-sidenav)
  function isVerticalFlowContainer(container) {
    if (!container || !container.isConnected) return false;
    const style = window.getComputedStyle(container);
    if (style.display === 'flex' || style.display === 'inline-flex') {
      return style.flexDirection === 'column' || style.flexDirection === 'column-reverse';
    }
    if (style.display === 'grid' || style.display === 'inline-grid') {
      return false;
    }
    return true;
  }

  // Shared vertical anchor resolver for sidebar sections (Folders, Trash) above Recent
  function findVerticalSidebarAnchor(sidebarRoot = findSidebarRoot(), options = {}) {
    if (!sidebarRoot) return null;
    const { allowListFallback = false } = options;

    const candidates = [];
    const convListTag = sidebarRoot.querySelector('conversations-list');
    if (convListTag && !isOwnedByExtension(convListTag)) {
      candidates.push(convListTag);
    }

    const recentHeader = findRecentHeader(sidebarRoot);
    if (recentHeader) {
      const headerParent = recentHeader.parentElement;
      if (
        headerParent &&
        headerParent !== sidebarRoot &&
        !headerParent.querySelector('[data-test-id="conversation"], .conversation-items-container')
      ) {
        candidates.push(headerParent);
      }
      candidates.push(recentHeader);
    }

    const listContainer = findConversationsListContainer(sidebarRoot);
    if (listContainer && !isOwnedByExtension(listContainer)) {
      candidates.push(listContainer);
    }

    for (const anchor of candidates) {
      let target = anchor;
      let parent = target.parentElement;
      while (parent && sidebarRoot.contains(parent) && !isVerticalFlowContainer(parent)) {
        target = parent;
        parent = target.parentElement;
      }
      if (parent && sidebarRoot.contains(parent) && isVerticalFlowContainer(parent)) {
        return { parent, beforeNode: target };
      }
    }

    if (allowListFallback && listContainer && isVerticalFlowContainer(listContainer)) {
      const firstNonOwned =
        Array.from(listContainer.children).find((ch) => !isOwnedByExtension(ch)) || null;
      return { parent: listContainer, beforeNode: firstNonOwned };
    }

    return null;
  }

  function findLoadMoreButton(sidebarRoot = findSidebarRoot()) {
    if (!sidebarRoot) return null;
    const direct = sidebarRoot.querySelector(
      'button[data-test-id="load-more-button"], button[data-test-id="show-more-button"]'
    );
    if (direct && !isOwnedByExtension(direct) && isVisible(direct)) return direct;

    const buttons = sidebarRoot.querySelectorAll('button');
    for (const btn of buttons) {
      if (isOwnedByExtension(btn) || !isVisible(btn)) continue;
      if (btn.closest('[data-test-id="conversation"], .conversation-items-container')) continue;
      const txt = normalizeText(extractCleanText(btn) || btn.textContent);
      if (LOAD_MORE_RE.test(txt)) return btn;
    }
    return null;
  }

  function findScrollableHistoryContainer(sidebarRoot = findSidebarRoot()) {
    if (!sidebarRoot) return null;
    const directCandidates = [
      sidebarRoot.querySelector('infinite-scroller'),
      sidebarRoot.querySelector('.overflow-container'),
      sidebarRoot.querySelector('conversations-list'),
      sidebarRoot.querySelector('[data-test-id="all-conversations"]'),
      sidebarRoot,
    ].filter(Boolean);

    for (const candidate of directCandidates) {
      if (candidate.scrollHeight > candidate.clientHeight + 20) return candidate;
    }

    const firstConv = sidebarRoot.querySelector('[data-test-id="conversation"], .conversation-items-container');
    let cur = firstConv?.parentElement || null;
    while (cur && cur !== document.body) {
      const style = window.getComputedStyle(cur);
      if (/(auto|scroll|overlay)/.test(style.overflowY) && cur.scrollHeight > cur.clientHeight + 20) {
        return cur;
      }
      cur = cur.parentElement;
    }
    return null;
  }

  function preserveSidebarScroll(sidebarRoot, fn) {
    const scroller = findScrollableHistoryContainer(sidebarRoot);
    const prevScrollTop = scroller ? scroller.scrollTop : null;
    try {
      return fn();
    } finally {
      if (scroller && prevScrollTop !== null && scroller.isConnected) {
        if (Math.abs(scroller.scrollTop - prevScrollTop) > 1) {
          scroller.scrollTop = prevScrollTop;
        }
      }
    }
  }

  root.selectors = Object.assign(root.selectors || {}, {
    findSidebarRoot,
    findConversationsListContainer,
    findRecentHeader,
    isVerticalFlowContainer,
    findVerticalSidebarAnchor,
    findLoadMoreButton,
    findScrollableHistoryContainer,
    preserveSidebarScroll,
  });
})();
```

### File: src/gemini/transcript.js
````js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { isOwnedByExtension, getCurrentConversationInfo, findConversationById, domToMarkdown } =
    root.selectors;

  function makePreview(md, maxLen = 110) {
    const flat = String(md || '')
      .replace(/```[\s\S]*?```/g, '[code]')
      .replace(/[#>*`[\]()]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (flat.length <= maxLen) return flat || '(empty)';
    return `${flat.slice(0, maxLen - 1).trim()}…`;
  }

  function extractConversationTurns() {
    const main =
      document.querySelector('main, chat-window, infinite-scroller.chat-history, [data-test-id="chat-history-container"]') ||
      document.body;
    if (!main) return [];

    const nodes = main.querySelectorAll(
      'user-query, model-response, [data-test-id="user-query"], [data-test-id="model-response"]'
    );

    const turns = [];
    const seen = new Set();

    for (const node of nodes) {
      if (isOwnedByExtension(node)) continue;
      if (node.parentElement?.closest('user-query, model-response')) continue;
      if (seen.has(node)) continue;
      seen.add(node);

      const isUser =
        node.tagName === 'USER-QUERY' || node.getAttribute('data-test-id') === 'user-query';

      const contentEl = isUser
        ? node.querySelector('.query-text, .user-query-container, [data-test-id="user-query-text"]') || node
        : node.querySelector('message-content .markdown, .model-response-text .markdown, message-content, .markdown') || node;

      const md = domToMarkdown(contentEl);
      if (!md) continue;

      turns.push({
        index: turns.length,
        role: isUser ? 'user' : 'model',
        markdown: md,
        preview: makePreview(md),
        element: node,
      });
    }

    return turns;
  }

  function getActiveChatTitle(turns = []) {
    const cur = getCurrentConversationInfo();
    if (cur) {
      const live = findConversationById(cur.id, { includeHiddenByFolders: true });
      if (live?.title && live.title !== 'Untitled conversation') {
        return live.title;
      }
    }
    const docTitle = (document.title || '')
      .replace(/^\s*Gemini\s*[-–—|·]\s*/i, '')
      .replace(/\s*[-–—|·]\s*Gemini\s*$/i, '')
      .trim();
    if (docTitle && !/^google\s+gemini$/i.test(docTitle)) {
      return docTitle;
    }
    const firstUser = turns.find((t) => t.role === 'user');
    if (firstUser) return makePreview(firstUser.markdown, 64);
    return 'Gemini conversation';
  }

  root.selectors = Object.assign(root.selectors || {}, {
    extractConversationTurns,
    getActiveChatTitle,
  });
})();
````

### File: src/options/backup-card.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const syncEngine = root.syncEngine;
  const { formatTimestamp } = root.options;

  function wireTwoStepDangerButton(btn, defaultLabel, onConfirm) {
    let armed = false;
    let timer = null;

    const reset = () => {
      armed = false;
      if (timer) {
        clearTimeout(timer);
        timer = null;
      }
      btn.classList.remove('is-confirming');
      btn.textContent = defaultLabel;
    };

    btn.addEventListener('click', async () => {
      if (!armed) {
        armed = true;
        btn.classList.add('is-confirming');
        btn.textContent = 'Confirm?';
        timer = setTimeout(reset, 4500);
        return;
      }
      reset();
      btn.disabled = true;
      try {
        await onConfirm();
      } finally {
        btn.disabled = false;
      }
    });
  }

  class OptionsBackupCard {
    constructor({ showBanner, refreshAll }) {
      this.showBanner = showBanner;
      this.refreshAll = refreshAll;
      this.parsedImport = null;

      this.statFolders = document.getElementById('stat-folders');
      this.statChats = document.getElementById('stat-chats');
      this.statTrash = document.getElementById('stat-trash');
      this.statAccounts = document.getElementById('stat-accounts');
      this.optExportTrash = document.getElementById('opt-export-trash');
      this.btnExportJson = document.getElementById('btn-export-json');
      this.importFileInput = document.getElementById('import-file-input');
      this.importPreview = document.getElementById('import-preview');
      this.btnImportJson = document.getElementById('btn-import-json');
      this.btnClearLocal = document.getElementById('btn-clear-local');
      this.btnClearSync = document.getElementById('btn-clear-sync');
    }

    init() {
      this.btnExportJson.addEventListener('click', () => this._onExport());
      this.importFileInput.addEventListener('change', () => this._onFileSelected());
      this.btnImportJson.addEventListener('click', () => this._onImport());

      wireTwoStepDangerButton(this.btnClearLocal, 'Clear local', async () => {
        await syncEngine.clearLocalData();
        this.showBanner('Cleared local folders and Trash on this device.', 'info');
        await this.refreshAll();
      });

      wireTwoStepDangerButton(this.btnClearSync, 'Clear cloud sync', async () => {
        const syncName = root.i18n?.getBrowserBrand?.().syncName || 'Browser Sync';
        await syncEngine.clearSyncCloudData();
        this.showBanner(`Cleared Groupir data from ${syncName} cloud storage.`, 'info');
        await this.refreshAll();
      });
    }

    renderSummary(summary) {
      this.statFolders.textContent = String(summary.folders);
      this.statChats.textContent = String(summary.filedChats);
      this.statTrash.textContent = String(summary.trashFolders + summary.trashChats);
      this.statAccounts.textContent = String(summary.accounts);
    }

    async _onExport() {
      try {
        const payload = await syncEngine.exportBackup({ includeTrash: this.optExportTrash.checked });
        const json = JSON.stringify(payload, null, 2);
        const blob = new Blob([json], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const dateTag = new Date().toISOString().slice(0, 10);

        const link = document.createElement('a');
        link.href = url;
        link.download = `groupir-backup-${dateTag}.json`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);

        this.showBanner(`Downloaded groupir-backup-${dateTag}.json.`, 'ok');
      } catch (err) {
        this.showBanner(`Export failed: ${err?.message || 'unexpected error'}.`, 'error');
      }
    }

    async _onFileSelected() {
      this.parsedImport = null;
      this.btnImportJson.disabled = true;
      this.importPreview.hidden = true;

      const file = this.importFileInput.files && this.importFileInput.files[0];
      if (!file) return;

      if (file.size > 5 * 1024 * 1024) {
        this.importPreview.hidden = false;
        this.importPreview.className = 'import-preview is-error';
        this.importPreview.textContent = 'File is larger than the 5 MB safety limit.';
        return;
      }

      try {
        const text = await file.text();
        const result = syncEngine.parseBackupFile(text);
        this.importPreview.hidden = false;

        if (!result.ok) {
          this.importPreview.className = 'import-preview is-error';
          this.importPreview.textContent = result.error;
          return;
        }

        this.parsedImport = result;
        this.btnImportJson.disabled = false;
        const c = result.counts;
        const trashTotal = c.trashFolders + c.trashChats;
        const dateStr = result.exportedAt ? ` · exported ${formatTimestamp(result.exportedAt)}` : '';
        this.importPreview.className = 'import-preview is-valid';
        this.importPreview.textContent = `Valid backup: ${c.folders} folder${c.folders === 1 ? '' : 's'}, ${c.filedChats} filed chat${c.filedChats === 1 ? '' : 's'}, ${trashTotal} in Trash (${c.accounts} account${c.accounts === 1 ? '' : 's'}${dateStr}).`;
      } catch {
        this.importPreview.hidden = false;
        this.importPreview.className = 'import-preview is-error';
        this.importPreview.textContent = 'Could not read the selected file.';
      }
    }

    async _onImport() {
      if (!this.parsedImport || !this.parsedImport.ok) return;
      const modeRadio = document.querySelector('input[name="import-mode"]:checked');
      const mode = modeRadio && modeRadio.value === 'replace' ? 'replace' : 'merge';

      this.btnImportJson.disabled = true;
      this.btnImportJson.textContent = 'Importing…';

      const res = await syncEngine.importBackup(this.parsedImport, { mode });
      this.btnImportJson.textContent = 'Import backup';

      if (res.ok) {
        this.parsedImport = null;
        this.importFileInput.value = '';
        this.importPreview.hidden = true;
        const syncName = root.i18n?.getBrowserBrand?.().syncName || 'Browser Sync';
        const syncNote =
          res.sync && !res.sync.ok && res.sync.error === 'quota_exceeded'
            ? ` (Saved locally; ${syncName} 100 KB quota exceeded.)`
            : res.sync && res.sync.ok
              ? ` and synced to ${syncName}.`
              : '.';
        this.showBanner(
          mode === 'replace'
            ? `Backup imported (replaced existing data)${syncNote}`
            : `Backup merged cleanly${syncNote}`,
          'ok'
        );
      } else {
        this.btnImportJson.disabled = false;
        this.showBanner(`Import failed: ${res.error || 'invalid backup'}.`, 'error');
      }

      await this.refreshAll();
    }
  }

  root.options = Object.assign(root.options || {}, { OptionsBackupCard });
})();
```

### File: src/options/gist-card.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const api = root.extApi || (typeof browser !== 'undefined' ? browser : chrome);
  const settingsApi = root.settings;
  const gistEngine = root.gistSyncEngine;
  const { STORAGE_KEYS } = root.schema;
  const { formatTimestamp } = root.options;
  const GITHUB_ORIGIN = 'https://api.github.com/*';

  const DIR_LABELS = {
    pull: 'Pulled from Gist',
    push: 'Pushed to Gist',
    merge: 'Merged with Gist',
    idle: 'Up to date',
  };

  class OptionsGistCard {
    constructor({ showBanner, refreshAll }) {
      this.showBanner = showBanner;
      this.refreshAll = refreshAll;

      this.optEnable = document.getElementById('opt-enable-gist-sync');
      this.dot = document.getElementById('gist-dot');
      this.statusText = document.getElementById('gist-status-text');
      this.metaPill = document.getElementById('gist-meta-pill');
      this.details = document.getElementById('gist-details');
      this.btnSyncNow = document.getElementById('btn-gist-sync-now');
      this.tokenInput = document.getElementById('opt-gist-token');
      this.btnSaveToken = document.getElementById('btn-save-gist-token');
      this.btnClearToken = document.getElementById('btn-clear-gist-token');
      this.tokenHint = document.getElementById('gist-token-hint');
    }

    init() {
      this.optEnable.addEventListener('change', () => this._onToggle());
      this.btnSyncNow.addEventListener('click', () => this._onSyncNow());
      this.btnSaveToken.addEventListener('click', () => this._onSaveToken());
      this.btnClearToken.addEventListener('click', () => this._onClearToken());
      this.tokenInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          this._onSaveToken();
        }
      });
    }

    render(status) {
      const active = Boolean(status.enabled && status.hasPermission);
      this.optEnable.checked = active;
      this.btnSyncNow.disabled = !active || !status.hasToken;

      this.tokenInput.value = '';
      this.tokenInput.placeholder = status.hasToken
        ? '•••••••••••••••• (saved locally)'
        : 'GitHub token (Gists: Read & Write)';
      this.btnClearToken.hidden = !status.hasToken;
      this.tokenHint.textContent = status.hasToken
        ? 'Token saved locally only (auto-discovers groupir-sync.json on any device).'
        : 'Create a GitHub token with Gists (Read & Write) permission — stored locally only.';

      const kb = (status.bytesUsed / 1024).toFixed(1);
      this.metaPill.textContent = status.gistId
        ? `${kb} KB · #${status.gistId.slice(0, 7)}`
        : `${kb} KB · Secret Gist`;

      if (!active) {
        this.dot.className = 'status-dot warn';
        this.statusText.textContent = 'GitHub Gist Sync disabled';
        this.details.textContent = 'Enable to sync across Chrome, Firefox & Android via a private GitHub Gist.';
        return;
      }

      if (!status.hasToken) {
        this.dot.className = 'status-dot warn';
        this.statusText.textContent = 'GitHub token required';
        this.details.textContent = 'Paste your GitHub token (Gists: Read & Write) below to start syncing.';
        return;
      }

      if (status.lastError) {
        this.dot.className = 'status-dot error';
        this.statusText.textContent = `Gist Sync error: ${status.lastError}`;
        this.details.textContent = 'Verify your token has Gists (Read & Write) permission.';
        return;
      }

      this.dot.className = 'status-dot ok';
      this.statusText.textContent = 'GitHub Gist Sync active';
      if (status.lastSyncAt) {
        const dir = DIR_LABELS[status.lastSyncDirection] || 'Synced';
        this.details.textContent = `Last sync: ${formatTimestamp(status.lastSyncAt)} · ${dir}`;
      } else {
        this.details.textContent = 'Ready — click Sync now to pull or create your private Gist.';
      }
    }

    _onToggle() {
      const wantEnable = this.optEnable.checked;
      if (wantEnable) {
        if (!api?.permissions?.request) {
          this.optEnable.checked = false;
          this.showBanner('Permissions API unavailable in this browser.', 'error');
          return;
        }
        // Record intent fire-and-forget before synchronous permissions.request()
        const permStore = api?.storage?.session || api?.storage?.local;
        permStore?.set?.({ rgi_pending_gh_perm: { target: 'gist', at: Date.now() } })?.catch?.(() => {});
        let reqPromise;
        try {
          reqPromise = api.permissions.request({ origins: [GITHUB_ORIGIN] });
        } catch {
          this.optEnable.checked = false;
          this.showBanner('Could not request permission for api.github.com.', 'error');
          return;
        }
        Promise.resolve(reqPromise)
          .then(async (granted) => {
            if (!granted) {
              this.optEnable.checked = false;
              this.showBanner('Permission for api.github.com was not granted.', 'error');
              return;
            }
            await settingsApi.save({ enableGistSync: true });
            const st = await gistEngine.getStatus();
            if (st.hasToken) {
              const res = await gistEngine.syncNow();
              this.showBanner(
                res.ok ? `GitHub Gist Sync enabled (${DIR_LABELS[res.direction] || 'synced'}).` : `Gist Sync warning: ${res.error}`,
                res.ok ? 'ok' : 'error'
              );
            } else {
              this.showBanner('GitHub Gist Sync enabled — paste your GitHub token below.', 'info');
            }
            await this.refreshAll();
          })
          .catch(() => {
            this.optEnable.checked = false;
            this.showBanner('Permission request for api.github.com failed.', 'error');
          });
        return;
      }

      settingsApi.save({ enableGistSync: false }).then(async () => {
        this.showBanner('GitHub Gist Sync disabled on this device.', 'info');
        await this.refreshAll();
      });
    }

    async _onSaveToken() {
      const val = this.tokenInput.value.trim();
      if (!val || val.length < 10 || val.length > 256 || /\s/.test(val)) {
        this.showBanner('Enter a valid GitHub Personal Access Token.', 'error');
        return;
      }
      if (api?.storage?.local) {
        await api.storage.local.set({ [STORAGE_KEYS.GIST_TOKEN]: val });
      }
      this.tokenInput.value = '';
      this.showBanner('GitHub Gist token saved locally.', 'ok');
      const st = await gistEngine.getStatus();
      if (st.enabled && st.hasPermission) {
        const res = await gistEngine.syncNow();
        if (res.ok) {
          this.showBanner(`Synced with private GitHub Gist (${DIR_LABELS[res.direction] || 'ok'}).`, 'ok');
        } else {
          this.showBanner(`Gist Sync failed: ${res.error}`, 'error');
        }
      }
      await this.refreshAll();
    }

    async _onClearToken() {
      if (api?.storage?.local) {
        await api.storage.local.remove([STORAGE_KEYS.GIST_TOKEN, STORAGE_KEYS.GIST_META]);
      }
      this.showBanner('Removed local GitHub Gist token.', 'info');
      await this.refreshAll();
    }

    async _onSyncNow() {
      this.btnSyncNow.disabled = true;
      this.btnSyncNow.textContent = 'Syncing…';
      const res = await gistEngine.syncNow();
      this.btnSyncNow.textContent = 'Sync now';
      if (res.ok) {
        this.showBanner(`GitHub Gist Sync complete (${DIR_LABELS[res.direction] || 'ok'}).`, 'ok');
      } else {
        this.showBanner(`GitHub Gist Sync failed: ${res.error || 'unknown error'}.`, 'error');
      }
      await this.refreshAll();
    }
  }

  root.options = Object.assign(root.options || {}, { OptionsGistCard });
})();
```

### File: src/options/options-import.css
```css
/* Options page import controls, radio cards, danger zone & responsive layout */

.card-actions-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.card-actions-end {
  justify-content: flex-end;
}

.check-row {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  cursor: pointer;
}

.file-input {
  width: 100%;
  padding: 12px;
  border-radius: 12px;
  border: 1px dashed var(--border);
  background: var(--surface-alt);
  color: var(--text);
  font: inherit;
  font-size: 13px;
  cursor: pointer;
}

.import-preview {
  padding: 11px 13px;
  border-radius: 10px;
  background: var(--surface-alt);
  border: 1px solid var(--border);
  font-size: 13px;
}

.import-preview[hidden] {
  display: none;
}

.import-preview.is-error {
  background: var(--danger-soft);
  color: var(--danger);
  border-color: transparent;
}

.import-preview.is-valid {
  background: var(--ok-soft);
  color: var(--ok);
  border-color: transparent;
}

.mode-fieldset {
  border: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  border: 0;
}

.radio-card {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid var(--border);
  background: var(--surface-alt);
  cursor: pointer;
}

.radio-card input {
  margin-top: 3px;
}

.radio-copy {
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 13px;
}

.danger-rows {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.danger-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 12px 14px;
  border-radius: 12px;
  background: var(--surface-alt);
  border: 1px solid var(--border);
}

.danger-row p {
  margin: 2px 0 0;
}

@media (max-width: 560px) {
  .summary-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .danger-row {
    flex-direction: column;
    align-items: flex-start;
  }
}
```

### File: src/options/options-panels.css
```css
/* Options page panels: switches, Firefox Sync status, quota meter & summary grid */

.switch-wrap {
  display: inline-flex;
  align-items: center;
  padding-top: 2px;
}

.switch {
  appearance: none;
  -webkit-appearance: none;
  width: 38px;
  height: 22px;
  border-radius: 999px;
  background: rgba(128, 128, 128, 0.35);
  position: relative;
  cursor: pointer;
  transition: background-color 150ms ease;
}

.switch::after {
  content: "";
  position: absolute;
  top: 2px;
  left: 2px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);
  transition: transform 150ms ease;
}

.switch:checked {
  background: var(--accent);
}

.switch:checked::after {
  transform: translateX(16px);
}

.sync-status-panel {
  background: var(--surface-alt);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 13px 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.sync-status-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.status-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--muted);
  flex-shrink: 0;
}

.status-dot.ok {
  background: var(--ok);
}

.status-dot.warn {
  background: var(--warn);
}

.status-dot.error {
  background: var(--danger);
}

.sync-status-text {
  font-weight: 600;
  font-size: 13.5px;
  flex: 1 1 auto;
}

.sync-meta-pill {
  font-size: 11.5px;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--surface);
  border: 1px solid var(--border);
  color: var(--muted);
  font-variant-numeric: tabular-nums;
}

.quota-track {
  width: 100%;
  height: 6px;
  border-radius: 999px;
  background: var(--surface-hover);
  overflow: hidden;
}

.quota-fill {
  height: 100%;
  width: 0%;
  border-radius: 999px;
  background: var(--accent);
  transition: width 220ms ease, background-color 220ms ease;
}

.quota-fill.warn {
  background: var(--warn);
}

.quota-fill.danger {
  background: var(--danger);
}

.sync-details-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.info-note {
  margin: 0;
  font-size: 12px;
  color: var(--muted);
  line-height: 1.45;
}

.summary-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

.stat-box {
  background: var(--surface-alt);
  border: 1px solid var(--border);
  border-radius: 11px;
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 2px;
}

.stat-value {
  font-size: 18px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.stat-label {
  font-size: 11.5px;
  color: var(--muted);
}

.gist-token-wrap {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 12px;
}

.gist-token-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.gist-token-input {
  flex: 1 1 auto;
  min-width: 0;
  padding: 8px 12px;
  border-radius: 10px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text);
  font: inherit;
  font-size: 13px;
}

.gist-token-input:focus {
  outline: 2px solid var(--accent);
  outline-offset: 1px;
}
```

### File: src/options/options.css
```css
/* Options page base: tokens, shell layout, header, banner, cards & buttons */

:root {
  color-scheme: light dark;
  --bg: #f8fafd;
  --surface: #ffffff;
  --surface-alt: #f0f4f9;
  --surface-hover: #e4eaf3;
  --border: rgba(31, 31, 31, 0.12);
  --text: #1f1f1f;
  --muted: #5f6368;
  --accent: #0b57d0;
  --accent-fg: #ffffff;
  --accent-soft: rgba(11, 87, 208, 0.12);
  --ok: #146c2e;
  --ok-soft: rgba(20, 108, 46, 0.12);
  --warn: #b06000;
  --warn-soft: rgba(176, 96, 0, 0.14);
  --danger: #b3261e;
  --danger-fg: #ffffff;
  --danger-soft: rgba(179, 38, 30, 0.12);
}

@media (prefers-color-scheme: dark) {
  :root {
    --bg: #131314;
    --surface: #1e1f20;
    --surface-alt: #282a2c;
    --surface-hover: #333538;
    --border: rgba(227, 227, 227, 0.13);
    --text: #e3e3e3;
    --muted: #9aa0a6;
    --accent: #8ab4f8;
    --accent-fg: #062e6f;
    --accent-soft: rgba(138, 180, 248, 0.16);
    --ok: #81c995;
    --ok-soft: rgba(129, 201, 149, 0.16);
    --warn: #fdd663;
    --warn-soft: rgba(253, 214, 99, 0.16);
    --danger: #f28b82;
    --danger-fg: #5c100c;
    --danger-soft: rgba(242, 139, 130, 0.16);
  }
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-height: 100vh;
  background: var(--bg);
  color: var(--text);
  font-family: "Google Sans", Roboto, system-ui, -apple-system, sans-serif;
  font-size: 14px;
  line-height: 1.45;
}

.page-shell {
  max-width: 720px;
  margin: 0 auto;
  padding: 28px 20px 48px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding-bottom: 6px;
}

.brand-wrap {
  display: flex;
  align-items: center;
  gap: 12px;
}

.brand-icon {
  border-radius: 10px;
  flex-shrink: 0;
}

.page-header h1 {
  margin: 0;
  font-size: 20px;
  font-weight: 600;
}

.subtitle {
  margin: 2px 0 0;
  font-size: 13px;
  color: var(--muted);
}

.version-badge {
  font-size: 12px;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 999px;
  background: var(--accent-soft);
  color: var(--accent);
  white-space: nowrap;
}

.banner {
  padding: 11px 14px;
  border-radius: 12px;
  font-size: 13px;
  font-weight: 500;
  border: 1px solid var(--border);
}

.banner[hidden] {
  display: none;
}

.banner-ok {
  background: var(--ok-soft);
  color: var(--ok);
  border-color: transparent;
}

.banner-error {
  background: var(--danger-soft);
  color: var(--danger);
  border-color: transparent;
}

.banner-info {
  background: var(--accent-soft);
  color: var(--accent);
  border-color: transparent;
}

.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.card-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
}

.card h2 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
}

.card-sub {
  margin: 3px 0 0;
  font-size: 12.5px;
  color: var(--muted);
}

.muted {
  color: var(--muted);
  font-size: 12.5px;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 8px 16px;
  border-radius: 999px;
  border: 1px solid transparent;
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: filter 120ms ease, background-color 120ms ease, opacity 120ms ease;
}

.btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.btn-primary {
  background: var(--accent);
  color: var(--accent-fg);
}

.btn-primary:hover:not(:disabled) {
  filter: brightness(0.95);
}

.btn-danger-outline {
  background: transparent;
  border-color: var(--border);
  color: var(--muted);
}

.btn-danger-outline:hover:not(:disabled) {
  border-color: var(--danger);
  color: var(--danger);
}

.btn-danger-outline.is-confirming {
  background: var(--danger);
  border-color: var(--danger);
  color: var(--danger-fg);
}

.btn:focus-visible,
button:focus-visible,
select:focus-visible,
input:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation: none !important;
    transition: none !important;
  }
}
```

### File: src/options/options.html
```html
<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Groupir — Sync &amp; Backup</title>
  <link rel="stylesheet" href="options.css">
  <link rel="stylesheet" href="options-panels.css">
  <link rel="stylesheet" href="options-import.css">
</head>

<body>
  <main class="page-shell">
    <header class="page-header">
      <div class="brand-wrap">
        <img class="brand-icon" src="../../icons/icon-96.png" alt="Groupir" width="40" height="40">
        <div>
          <h1 data-i18n="optionsTitle">Groupir — Sync &amp; Backup</h1>
          <p class="subtitle" data-i18n="optionsSubtitle">Multi-device Firefox Sync &amp; portable JSON backups</p>
        </div>
      </div>
      <span class="version-badge" id="version-badge">v1.5.0</span>
    </header>

    <div class="banner" id="feedback-banner" role="status" aria-live="polite" hidden></div>

    <!-- Card 1: Browser Sync -->
    <section class="card">
      <div class="card-head">
        <div>
          <h2 data-brand-sync>Firefox Sync</h2>
          <p class="card-sub" data-brand-sync>Automatically sync settings, folders, filed chats, and Trash across your Firefox devices.
          </p>
        </div>
        <label class="switch-wrap" data-brand-sync title="Enable or disable Firefox Sync on this device">
          <input type="checkbox" id="opt-enable-sync" class="switch" data-brand-sync aria-label="Enable Firefox Sync">
        </label>
      </div>

      <div class="sync-status-panel">
        <div class="sync-status-row">
          <span class="status-dot" id="sync-dot"></span>
          <span class="sync-status-text" id="sync-status-text" data-brand-sync>Checking Firefox Sync…</span>
          <span class="sync-meta-pill" id="sync-meta-pill">0 KB / 100 KB</span>
        </div>

        <div class="quota-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" data-brand-sync aria-label="Firefox Sync storage usage">
          <div class="quota-fill" id="sync-quota-fill"></div>
        </div>

        <div class="sync-details-row">
          <span class="muted" id="sync-details">Waiting for status…</span>
          <button type="button" class="btn btn-primary" id="btn-sync-now" data-i18n="popupSyncNow">Sync now</button>
        </div>
      </div>

      <p class="info-note" id="sync-info-note">
        Uses Firefox's built-in end-to-end encrypted Sync storage (zero external servers, zero data collection).
        Make sure you are signed in to your Firefox Account with <strong>Add-ons</strong> enabled in Firefox Sync
        settings.
      </p>
    </section>

    <!-- Card 1b: GitHub Gist Sync (PC <-> Android) -->
    <section class="card">
      <div class="card-head">
        <div>
          <h2 data-i18n="optionsGistTitle">GitHub Gist Sync (Cross-Device)</h2>
          <p class="card-sub" data-i18n="optionsGistSub">Real-time cross-device sync via a private Secret Gist on your own GitHub account (works across Chrome, Firefox &amp; Android, and survives reinstalls).</p>
        </div>
        <label class="switch-wrap" title="Enable or disable GitHub Gist Sync on this device">
          <input type="checkbox" id="opt-enable-gist-sync" class="switch" aria-label="Enable GitHub Gist Sync">
        </label>
      </div>

      <div class="sync-status-panel">
        <div class="sync-status-row">
          <span class="status-dot" id="gist-dot"></span>
          <span class="sync-status-text" id="gist-status-text">Checking GitHub Gist Sync…</span>
          <span class="sync-meta-pill" id="gist-meta-pill">0.0 KB · Secret Gist</span>
        </div>

        <div class="sync-details-row">
          <span class="muted" id="gist-details">Waiting for status…</span>
          <button type="button" class="btn btn-primary" id="btn-gist-sync-now" disabled>Sync now</button>
        </div>
      </div>

      <div class="gist-token-wrap">
        <div class="gist-token-row">
          <input
            type="password"
            id="opt-gist-token"
            class="gist-token-input"
            placeholder="GitHub token (Gists: Read &amp; Write)"
            autocomplete="off"
            spellcheck="false"
            aria-label="GitHub token with Gists Read and Write permission"
          >
          <button type="button" class="btn btn-primary" id="btn-save-gist-token">Save</button>
          <button type="button" class="btn btn-danger-outline" id="btn-clear-gist-token" hidden>Clear</button>
        </div>
        <p class="info-note" id="gist-token-hint">
          Create a GitHub token with <strong>Gists: Read &amp; Write</strong> permission — stored locally only, never synced. Auto-discovers <code>groupir-sync.json</code> on your other devices.
        </p>
      </div>
    </section>

    <!-- Card 2: Export JSON Backup -->
    <section class="card">
      <div class="card-head">
        <div>
          <h2 data-i18n="optionsExportBackup">Export Backup</h2>
          <p class="card-sub" data-i18n="optionsExportSub">Download a portable JSON snapshot of your folders, instructions, filed chats, prompts, tags, GitHub links, and settings.</p>
        </div>
      </div>

      <div class="summary-grid" id="local-summary">
        <div class="stat-box">
          <span class="stat-value" id="stat-folders">0</span>
          <span class="stat-label">Folders</span>
        </div>
        <div class="stat-box">
          <span class="stat-value" id="stat-chats">0</span>
          <span class="stat-label">Filed chats</span>
        </div>
        <div class="stat-box">
          <span class="stat-value" id="stat-trash">0</span>
          <span class="stat-label">In Trash</span>
        </div>
        <div class="stat-box">
          <span class="stat-value" id="stat-accounts">0</span>
          <span class="stat-label">Accounts</span>
        </div>
      </div>

      <div class="card-actions-row">
        <label class="check-row">
          <input type="checkbox" id="opt-export-trash" checked>
          <span>Include Trash items</span>
        </label>
        <button type="button" class="btn btn-primary" id="btn-export-json" data-i18n="optionsExportBtn">Download JSON backup</button>
      </div>
    </section>

    <!-- Card 3: Import JSON Backup -->
    <section class="card">
      <div class="card-head">
        <div>
          <h2 data-i18n="optionsImportBackup">Import Backup</h2>
          <p class="card-sub" data-i18n="optionsImportSub">Restore from a Groupir JSON backup file (validated locally, max 5 MB).</p>
        </div>
      </div>

      <div class="import-picker-row">
        <input type="file" id="import-file-input" accept=".json,application/json" class="file-input" aria-label="Choose a Groupir JSON backup file">
      </div>

      <div class="import-preview" id="import-preview" hidden></div>

      <fieldset class="mode-fieldset">
        <legend class="sr-only">Import mode</legend>
        <label class="radio-card">
          <input type="radio" name="import-mode" value="merge" checked>
          <span class="radio-copy">
            <strong>Merge with existing data (Recommended)</strong>
            <span class="muted">Combines imported folders, chats, and Trash without wiping current items.</span>
          </span>
        </label>
        <label class="radio-card">
          <input type="radio" name="import-mode" value="replace">
          <span class="radio-copy">
            <strong>Replace existing data</strong>
            <span class="muted" data-brand-sync>Overwrites local folders and Trash (and Firefox Sync copy if enabled).</span>
          </span>
        </label>
      </fieldset>

      <div class="card-actions-row card-actions-end">
        <button type="button" class="btn btn-primary" id="btn-import-json" data-i18n="optionsImportBtn" disabled>Import backup</button>
      </div>
    </section>

    <!-- Card 4: Data Management -->
    <section class="card card-danger-zone">
      <div class="card-head">
        <div>
          <h2 data-i18n="optionsDataManagement">Data Management</h2>
          <p class="card-sub" data-i18n="optionsDataManagementSub">Reset extension storage independently. Never deletes conversations on Gemini.</p>
        </div>
      </div>

      <div class="danger-rows">
        <div class="danger-row">
          <div>
            <strong data-i18n="optionsClearLocalTitle">Clear local extension data</strong>
            <p class="muted" data-i18n="optionsClearLocalSub">Removes all locally saved folders, Trash, prompts, tags, GitHub links, tokens, and usage cache on this device and pauses Sync.</p>
          </div>
          <button type="button" class="btn btn-danger-outline" id="btn-clear-local" data-i18n="optionsClearLocalBtn">Clear local</button>
        </div>

        <div class="danger-row">
          <div>
            <strong data-brand-sync>Clear Firefox Sync cloud copy</strong>
            <p class="muted" data-brand-sync>Deletes synced Groupir chunks from Firefox Sync (keeps local data intact).</p>
          </div>
          <button type="button" class="btn btn-danger-outline" id="btn-clear-sync" data-i18n="optionsClearSyncBtn">Clear cloud sync</button>
        </div>
      </div>
    </section>
  </main>

  <script src="../shared/settings.js"></script>
  <script src="../shared/i18n.js"></script>
  <script src="../shared/icons.js"></script>
  <script src="../shared/dom.js"></script>
  <script src="../gemini/routes.js"></script>
  <script src="../shared/schema.js"></script>
  <script src="../shared/schema-trash.js"></script>
  <script src="../sync/compression.js"></script>
  <script src="../sync/extras.js"></script>
  <script src="../sync/merge.js"></script>
  <script src="../sync/pack.js"></script>
  <script src="../sync/codec.js"></script>
  <script src="../sync/backup.js"></script>
  <script src="../sync/storage-io.js"></script>
  <script src="../sync/backup-ops.js"></script>
  <script src="../sync/engine.js"></script>
  <script src="../sync/gist-engine.js"></script>
  <script src="sync-card.js"></script>
  <script src="gist-card.js"></script>
  <script src="backup-card.js"></script>
  <script src="options.js"></script>
</body>

</html>
```

### File: src/options/options.js
```js
(() => {
  'use strict';

  const root = globalThis.Groupir;
  const api = root.extApi;
  const syncEngine = root.syncEngine;
  const gistEngine = root.gistSyncEngine;
  const { OptionsSyncCard, OptionsGistCard, OptionsBackupCard } = root.options;

  const versionBadge = document.getElementById('version-badge');
  const feedbackBanner = document.getElementById('feedback-banner');
  let bannerTimer = null;

  function showBanner(message, variant = 'info', durationMs = 5000) {
    if (bannerTimer) {
      clearTimeout(bannerTimer);
      bannerTimer = null;
    }
    feedbackBanner.hidden = false;
    feedbackBanner.className = `banner banner-${variant}`;
    feedbackBanner.textContent = message;
    if (durationMs > 0) {
      bannerTimer = setTimeout(() => {
        feedbackBanner.hidden = true;
      }, durationMs);
    }
  }

  let syncCard = null;
  let gistCard = null;
  let backupCard = null;

  async function refreshAll() {
    const manifest = api?.runtime?.getManifest ? api.runtime.getManifest() : null;
    if (manifest?.version && versionBadge) {
      versionBadge.textContent = `v${manifest.version}`;
    }

    const [status, gistStatus, summary] = await Promise.all([
      syncEngine.getSyncStatus(),
      gistEngine.getStatus(),
      syncEngine.getLocalSummary(),
    ]);

    syncCard.render(status);
    gistCard.render(gistStatus);
    backupCard.renderSummary(summary);
  }

  syncCard = new OptionsSyncCard({ showBanner, refreshAll });
  gistCard = new OptionsGistCard({ showBanner, refreshAll });
  backupCard = new OptionsBackupCard({ showBanner, refreshAll });
  syncCard.init();
  gistCard.init();
  backupCard.init();

  let refreshTimer = null;
  const IGNORED_KEYS = new Set([
    root.schema.STORAGE_KEYS.USAGE_LIMITS,
    root.schema.STORAGE_KEYS.PENDING_CHAT,
  ]);

  if (api?.storage?.onChanged) {
    api.storage.onChanged.addListener((changes) => {
      const relevant = Object.keys(changes || {}).some((k) => !IGNORED_KEYS.has(k));
      if (!relevant) return;
      if (refreshTimer) clearTimeout(refreshTimer);
      refreshTimer = setTimeout(() => {
        refreshTimer = null;
        refreshAll();
      }, 150);
    });
  }

  refreshAll();
})();
```

### File: src/options/sync-card.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const settingsApi = root.settings;
  const syncEngine = root.syncEngine;
  const brand = root.i18n?.getBrowserBrand?.() || {
    isFirefox: false,
    browserName: 'Browser',
    syncName: 'Browser Sync',
    accountName: 'browser account',
    syncToggleName: 'Extensions',
  };

  function formatKb(bytes) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  function formatTimestamp(ts) {
    if (!ts) return 'Never';
    try {
      return new Date(ts).toLocaleString();
    } catch {
      return 'Recently';
    }
  }

  class OptionsSyncCard {
    constructor({ showBanner, refreshAll }) {
      this.showBanner = showBanner;
      this.refreshAll = refreshAll;

      this.optEnableSync = document.getElementById('opt-enable-sync');
      this.syncDot = document.getElementById('sync-dot');
      this.syncStatusText = document.getElementById('sync-status-text');
      this.syncMetaPill = document.getElementById('sync-meta-pill');
      this.syncQuotaTrack = document.querySelector('.quota-track');
      this.syncQuotaFill = document.getElementById('sync-quota-fill');
      this.syncDetails = document.getElementById('sync-details');
      this.syncInfoNote = document.getElementById('sync-info-note');
      this.btnSyncNow = document.getElementById('btn-sync-now');
      this.isFirefoxAndroid = brand.isFirefox && /Android/i.test(navigator.userAgent || '');
    }

    init() {
      this._renderInfoNote();
      this.optEnableSync.addEventListener('change', () => this._onToggleSync());
      this.btnSyncNow.addEventListener('click', () => this._onSyncNow());
    }

    _renderInfoNote() {
      if (!this.syncInfoNote) return;
      if (this.isFirefoxAndroid) {
        this.syncInfoNote.textContent =
          'Firefox Android stores browser.storage.sync locally only (Mozilla platform limitation). Enable GitHub Gist Sync below for real cross-device sync.';
        return;
      }
      if (brand.isFirefox) return;
      const strong = document.createElement('strong');
      strong.textContent = brand.syncToggleName;
      this.syncInfoNote.replaceChildren(
        document.createTextNode(
          `Uses ${brand.browserName}'s built-in Sync storage (zero external servers, zero data collection). Make sure you are signed in to your ${brand.accountName} with `
        ),
        strong,
        document.createTextNode(` enabled in ${brand.syncName} settings.`)
      );
    }

    render(status) {
      this.optEnableSync.checked = status.enabled;
      this.optEnableSync.disabled = !status.available;
      this.btnSyncNow.disabled = !status.available || !status.enabled;

      this.syncMetaPill.textContent = `${formatKb(status.bytesUsed)} / ${formatKb(status.quotaBytes)}`;
      if (this.syncQuotaTrack) this.syncQuotaTrack.setAttribute('aria-valuenow', String(status.percentUsed));
      this.syncQuotaFill.style.width = `${status.percentUsed}%`;
      this.syncQuotaFill.className = `quota-fill${
        status.percentUsed >= 90 ? ' danger' : status.percentUsed >= 70 ? ' warn' : ''
      }`;

      if (!status.available) {
        this.syncDot.className = 'status-dot error';
        this.syncStatusText.textContent = `${brand.syncName} unavailable in this context`;
        this.syncDetails.textContent = 'Your data remains safely stored in local extension storage.';
      } else if (this.isFirefoxAndroid && status.enabled) {
        this.syncDot.className = 'status-dot warn';
        this.syncStatusText.textContent = 'Firefox Android: local-only storage.sync';
        this.syncDetails.textContent = 'Use GitHub Gist Sync below to sync between PC and Firefox Android.';
      } else if (!status.enabled) {
        this.syncDot.className = 'status-dot';
        this.syncStatusText.textContent = `${brand.syncName} is paused on this device`;
        this.syncDetails.textContent = status.hasRemoteData
          ? `Cloud copy holds ${formatKb(status.bytesUsed)} (${status.chunkCount} chunk${status.chunkCount === 1 ? '' : 's'}).`
          : `Enable the switch above to sync across your ${brand.browserName} devices.`;
      } else if (status.lastError === 'quota_exceeded') {
        this.syncDot.className = 'status-dot error';
        this.syncStatusText.textContent = 'Sync quota exceeded (> 100 KB)';
        this.syncDetails.textContent = 'All data is safely kept locally. Use Export JSON or trim very long folder instructions.';
      } else if (status.lastError) {
        this.syncDot.className = 'status-dot warn';
        this.syncStatusText.textContent = 'Sync warning';
        this.syncDetails.textContent = `Last error: ${status.lastError}`;
      } else {
        this.syncDot.className = 'status-dot ok';
        this.syncStatusText.textContent = status.lastSyncAt ? `${brand.syncName} active` : `${brand.syncName} enabled`;
        const bits = [`Last sync: ${formatTimestamp(status.lastSyncAt)}`];
        if (status.chunkCount > 0) {
          bits.push(`${status.chunkCount} chunk${status.chunkCount === 1 ? '' : 's'}${status.compressed ? ' · gzip' : ''}`);
        }
        this.syncDetails.textContent = bits.join(' · ');
      }
    }

    async _onToggleSync() {
      const enabled = this.optEnableSync.checked;
      await settingsApi.save({ enableSync: enabled }, { fromSync: true });
      if (enabled) {
        this.btnSyncNow.disabled = true;
        this.btnSyncNow.textContent = 'Syncing…';
        const res = await syncEngine.syncNow();
        this.btnSyncNow.textContent = 'Sync now';
        if (res.ok) {
          this.showBanner(`${brand.syncName} enabled and synchronized.`, 'ok');
        } else {
          this.showBanner(`${brand.syncName} enabled, but sync reported: ${res.error}.`, 'error');
        }
      } else {
        this.showBanner(`${brand.syncName} paused on this device. Local storage remains active.`, 'info');
      }
      await this.refreshAll();
    }

    async _onSyncNow() {
      this.btnSyncNow.disabled = true;
      this.btnSyncNow.textContent = 'Syncing…';
      const res = await syncEngine.syncNow();
      this.btnSyncNow.textContent = 'Sync now';
      if (res.ok) {
        const label =
          res.direction === 'merge'
            ? `Merged local and remote ${brand.syncName} changes.`
            : res.direction === 'pull'
              ? `Pulled latest changes from ${brand.syncName}.`
              : res.direction === 'push'
                ? `Pushed local changes to ${brand.syncName}.`
                : `Already up to date with ${brand.syncName}.`;
        this.showBanner(label, 'ok');
      } else if (res.error === 'quota_exceeded') {
        this.showBanner(
          `Sync data exceeds the 100 KB ${brand.syncName} limit. Local data is untouched — use Export JSON.`,
          'error',
          7000
        );
      } else {
        this.showBanner(`Sync failed: ${res.error || 'unknown error'}.`, 'error');
      }
      await this.refreshAll();
    }
  }

  root.options = Object.assign(root.options || {}, { OptionsSyncCard, formatTimestamp });
})();
```

### File: src/popup/gist-panel.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const api = root.extApi || (typeof browser !== 'undefined' ? browser : chrome);
  const settingsApi = root.settings;
  const gistEngine = root.gistSyncEngine;
  const { STORAGE_KEYS } = root.schema;
  const GITHUB_ORIGIN = 'https://api.github.com/*';

  const DIR_LABELS = {
    pull: 'Pulled',
    push: 'Pushed',
    merge: 'Merged',
    idle: 'Up to date',
  };

  class PopupGistPanel {
    constructor(tabBridge) {
      this.tabBridge = tabBridge;
      this.optEnable = document.getElementById('opt-enable-gist-sync');
      this.hint = document.getElementById('gist-sync-hint');
      this.box = document.getElementById('popup-gist-box');
      this.tokenInput = document.getElementById('opt-popup-gist-token');
      this.btnSaveToken = document.getElementById('btn-save-popup-gist-token');
      this.btnClearToken = document.getElementById('btn-clear-popup-gist-token');
      this.btnSyncNow = document.getElementById('btn-gist-sync-now');
      this.tokenHint = document.getElementById('popup-gist-token-hint');
    }

    init() {
      if (!this.optEnable) return;
      this.optEnable.addEventListener('change', () => this._onToggle());
      this.btnSaveToken.addEventListener('click', () => this._onSaveToken());
      this.btnClearToken.addEventListener('click', () => this._onClearToken());
      this.btnSyncNow.addEventListener('click', () => this._onSyncNow());
      this.tokenInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          this._onSaveToken();
        }
      });
    }

    async load() {
      if (!this.optEnable || !gistEngine) return;
      const st = await gistEngine.getStatus();
      const active = Boolean(st.enabled && st.hasPermission);
      this.optEnable.checked = active;
      this.box.hidden = !active;
      this.btnSyncNow.disabled = !active || !st.hasToken;

      this.tokenInput.value = '';
      this.tokenInput.placeholder = st.hasToken
        ? '•••••••••••••••• (saved locally)'
        : 'GitHub token (Gists: Read & Write)';
      this.btnClearToken.hidden = !st.hasToken;
      this.tokenHint.textContent = st.hasToken
        ? 'Token saved locally · auto-discovers groupir-sync.json'
        : 'Paste a GitHub token with Gists (Read & Write) permission.';

      if (!active) {
        this.hint.textContent = 'Private Secret Gist · Chrome, Firefox & Android';
      } else if (!st.hasToken) {
        this.hint.textContent = 'Enabled · paste your GitHub Gist token below';
      } else if (st.lastError) {
        this.hint.textContent = `Gist Sync error: ${st.lastError}`;
      } else {
        const kb = (st.bytesUsed / 1024).toFixed(1);
        const dir = DIR_LABELS[st.lastSyncDirection] || (st.lastSyncAt ? 'Synced' : 'Ready');
        const idTag = st.gistId ? ` · #${st.gistId.slice(0, 7)}` : '';
        this.hint.textContent = `${dir} · ${kb} KB${idTag}`;
      }
    }

    _onToggle() {
      const wantEnable = this.optEnable.checked;
      if (wantEnable) {
        if (!api?.permissions?.request) {
          this.optEnable.checked = false;
          this.box.hidden = true;
          this.hint.textContent = 'Permissions API unavailable';
          return;
        }
        // Record intent fire-and-forget before synchronous permissions.request()
        const permStore = api?.storage?.session || api?.storage?.local;
        permStore?.set?.({ rgi_pending_gh_perm: { target: 'gist', at: Date.now() } })?.catch?.(() => {});
        let reqPromise;
        try {
          reqPromise = api.permissions.request({ origins: [GITHUB_ORIGIN] });
        } catch {
          this.optEnable.checked = false;
          this.box.hidden = true;
          this.hint.textContent = 'Could not request api.github.com permission';
          return;
        }
        Promise.resolve(reqPromise)
          .then(async (granted) => {
            if (!granted) {
              this.optEnable.checked = false;
              this.box.hidden = true;
              this.hint.textContent = 'Permission for api.github.com was not granted';
              return;
            }
            const next = await settingsApi.save({ enableGistSync: true });
            await this.tabBridge.syncSettingsToTab(next);
            await this.load();
          })
          .catch(() => {
            this.optEnable.checked = false;
            this.box.hidden = true;
            this.hint.textContent = 'Permission request failed';
          });
        return;
      }

      settingsApi.save({ enableGistSync: false }).then(async (next) => {
        await this.tabBridge.syncSettingsToTab(next);
        await this.load();
      });
    }

    async _onSaveToken() {
      const val = this.tokenInput.value.trim();
      if (!val || val.length < 10 || val.length > 256 || /\s/.test(val)) {
        this.tokenHint.textContent = 'Enter a valid GitHub Personal Access Token.';
        return;
      }
      if (api?.storage?.local) {
        await api.storage.local.set({ [STORAGE_KEYS.GIST_TOKEN]: val });
      }
      await this.load();
      await this._onSyncNow();
    }

    async _onClearToken() {
      if (api?.storage?.local) {
        await api.storage.local.remove([STORAGE_KEYS.GIST_TOKEN, STORAGE_KEYS.GIST_META]);
      }
      await this.load();
    }

    async _onSyncNow() {
      this.btnSyncNow.disabled = true;
      this.btnSyncNow.textContent = 'Syncing…';
      const res = await gistEngine.syncNow();
      this.btnSyncNow.textContent = res.ok ? (DIR_LABELS[res.direction] || 'Synced') : 'Failed';
      await this.load();
      await this.tabBridge.refreshTabStatus();
      setTimeout(() => {
        this.btnSyncNow.textContent = 'Gist Sync now';
        this.load();
      }, 1500);
    }
  }

  root.popup = Object.assign(root.popup || {}, { PopupGistPanel });
})();
```

### File: src/popup/github-panel.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const api = root.extApi || (typeof browser !== 'undefined' ? browser : chrome);
  const settingsApi = root.settings;
  const TOKEN_STORAGE_KEY = root.schema.STORAGE_KEYS.GITHUB_TOKEN;
  const GITHUB_ORIGIN = 'https://api.github.com/*';
  const GITHUB_URL_RE = /^https:\/\/github\.com\/([a-zA-Z0-9_.-]+)\/([a-zA-Z0-9_.-]+)(?:\/[^\s]*)?$/i;

  class PopupGithubPanel {
    constructor(tabBridge) {
      this.tabBridge = tabBridge;
      this.repoInput = document.getElementById('opt-github-repo');
      this.repoHint = document.getElementById('gh-repo-hint');
      this.btnSaveRepo = document.getElementById('btn-save-gh-repo');
      this.btnClearRepo = document.getElementById('btn-clear-gh-repo');

      this.optAuto = document.getElementById('opt-github-auto');
      this.autoHint = document.getElementById('gh-auto-hint');
      this.tokenBox = document.getElementById('gh-token-box');
      this.tokenInput = document.getElementById('opt-github-token');
      this.tokenHint = document.getElementById('gh-token-hint');
      this.btnSaveToken = document.getElementById('btn-save-gh-token');
      this.btnClearToken = document.getElementById('btn-clear-gh-token');
    }

    init() {
      this.btnSaveRepo.addEventListener('click', () => this._onSaveRepo());
      this.btnClearRepo.addEventListener('click', () => this._onClearRepo());
      this.repoInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          this._onSaveRepo();
        }
      });

      this.optAuto.addEventListener('change', () => this._onToggleAuto());
      this.btnSaveToken.addEventListener('click', () => this._onSaveToken());
      this.btnClearToken.addEventListener('click', () => this._onClearToken());
      this.tokenInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          this._onSaveToken();
        }
      });
    }

    syncFromTabStatus(status) {
      const connected = Boolean(status && status.ok && !status.needsReload);
      const hasChat = Boolean(connected && status.hasActiveChat);
      const link = connected ? status.githubLink || null : null;

      this.repoInput.disabled = !hasChat;
      this.btnSaveRepo.disabled = !hasChat;
      this.btnClearRepo.hidden = !hasChat || !link;

      if (!connected) {
        this.repoInput.value = '';
        this.repoHint.textContent = 'Open a Gemini chat to view or change its linked repo.';
        return;
      }

      if (!hasChat) {
        this.repoInput.value = '';
        this.repoHint.textContent = 'Open an existing Gemini conversation to link a GitHub repo.';
        return;
      }

      if (link) {
        this.repoInput.value = link.repoUrl || '';
        const shaNote = link.lastSha ? ` · commit ${link.lastSha.slice(0, 7)}` : '';
        this.repoHint.textContent = `Saved: ${link.label}${shaNote}`;
      } else {
        this.repoInput.value = '';
        this.repoHint.textContent = 'No GitHub repository linked to this chat yet.';
      }
    }

    async _onSaveRepo() {
      const repoUrl = this.repoInput.value.trim();
      const match = repoUrl.match(GITHUB_URL_RE);
      if (!match || match[1] === '.' || match[1] === '..' || match[2] === '.' || match[2] === '..') {
        this.repoHint.textContent = 'Enter a valid URL (https://github.com/owner/repo).';
        return;
      }
      const resp = await this.tabBridge.sendToActiveTab({
        type: 'RGI_SET_GITHUB_LINK',
        repoUrl,
      });
      if (resp && resp.ok) {
        this.syncFromTabStatus(resp);
        this.repoHint.textContent = `Updated link: ${resp.githubLink?.label || repoUrl}`;
      } else {
        this.repoHint.textContent = resp?.error || 'Could not update GitHub link on active tab.';
      }
    }

    async _onClearRepo() {
      const resp = await this.tabBridge.sendToActiveTab({ type: 'RGI_CLEAR_GITHUB_LINK' });
      if (resp && resp.ok) {
        this.syncFromTabStatus(resp);
        this.repoHint.textContent = 'Removed remembered GitHub link for this chat.';
      }
    }

    async _hasPermission() {
      if (!api?.permissions?.contains) return false;
      try {
        return await api.permissions.contains({ origins: [GITHUB_ORIGIN] });
      } catch {
        return false;
      }
    }

    async _readToken() {
      if (!api?.storage?.local) return '';
      try {
        const res = await api.storage.local.get(TOKEN_STORAGE_KEY);
        return typeof res?.[TOKEN_STORAGE_KEY] === 'string' ? res[TOKEN_STORAGE_KEY].trim() : '';
      } catch {
        return '';
      }
    }

    async load() {
      const [s, permitted, token] = await Promise.all([
        settingsApi.load(),
        this._hasPermission(),
        this._readToken(),
      ]);

      const active = Boolean(s.enableGithubAutoRefresh && permitted);
      this.optAuto.checked = active;
      this.tokenBox.hidden = !active;
      this.autoHint.textContent = active
        ? 'Active · checks on tab focus & every 45s (ETag)'
        : 'Checks api.github.com via ETag when tab is active';

      this._renderTokenState(Boolean(token));
    }

    _renderTokenState(hasToken) {
      this.tokenInput.value = '';
      this.tokenInput.placeholder = hasToken
        ? '•••••••••••••••• (saved locally)'
        : 'GitHub token (private repos only)';
      this.btnClearToken.hidden = !hasToken;
      this.tokenHint.textContent = hasToken
        ? 'Token saved locally (private repos enabled · never synced).'
        : 'Optional — stored locally only (Contents: Read-only).';
    }

    _onToggleAuto() {
      const wantEnable = this.optAuto.checked;

      if (wantEnable) {
        if (!api?.permissions?.request) {
          this.optAuto.checked = false;
          this.tokenBox.hidden = true;
          this.autoHint.textContent = 'Permissions API unavailable in this browser';
          return;
        }

        // Record intent fire-and-forget before synchronous permissions.request()
        const permStore = api?.storage?.session || api?.storage?.local;
        permStore?.set?.({ rgi_pending_gh_perm: { target: 'auto_refresh', at: Date.now() } })?.catch?.(() => {});
        let reqPromise;
        try {
          reqPromise = api.permissions.request({ origins: [GITHUB_ORIGIN] });
        } catch {
          this.optAuto.checked = false;
          this.tokenBox.hidden = true;
          this.autoHint.textContent = 'Could not request permission for api.github.com';
          return;
        }

        Promise.resolve(reqPromise)
          .then(async (granted) => {
            if (!granted) {
              this.optAuto.checked = false;
              this.tokenBox.hidden = true;
              this.autoHint.textContent = 'Permission for api.github.com was not granted';
              return;
            }
            const next = await settingsApi.save({ enableGithubAutoRefresh: true });
            this.tokenBox.hidden = false;
            this.autoHint.textContent = 'Active · checks on tab focus & every 45s (ETag)';
            await this.tabBridge.syncSettingsToTab(next);
          })
          .catch(() => {
            this.optAuto.checked = false;
            this.tokenBox.hidden = true;
            this.autoHint.textContent = 'Permission request failed';
          });
        return;
      }

      settingsApi.save({ enableGithubAutoRefresh: false }).then(async (next) => {
        this.tokenBox.hidden = true;
        this.autoHint.textContent = 'Checks api.github.com via ETag when tab is active';
        await this.tabBridge.syncSettingsToTab(next);
      });
    }

    async _onSaveToken() {
      const val = this.tokenInput.value.trim();
      if (!val || val.length < 10 || val.length > 256 || /\s/.test(val)) {
        this.tokenHint.textContent = 'Enter a valid GitHub Personal Access Token.';
        return;
      }
      if (api?.storage?.local) {
        await api.storage.local.set({ [TOKEN_STORAGE_KEY]: val });
      }
      this._renderTokenState(true);
      this.tokenHint.textContent = 'Token saved locally (private repos enabled · never synced).';
    }

    async _onClearToken() {
      if (api?.storage?.local) {
        await api.storage.local.remove(TOKEN_STORAGE_KEY);
      }
      this._renderTokenState(false);
    }
  }

  root.popup = Object.assign(root.popup || {}, { PopupGithubPanel });
})();
```

### File: src/popup/popup-controls.css
```css
/* Popup controls: settings sections, switches, selects, mini buttons, GitHub inputs & footer */

.settings-section {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.settings-section h2 {
  margin: 0 0 2px;
  font-size: 11.5px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--muted);
}

.setting-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  cursor: pointer;
}

.setting-row.is-disabled {
  opacity: 0.45;
  pointer-events: none;
}

.setting-copy {
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
}

.setting-title {
  font-size: 12.5px;
  font-weight: 500;
}

.setting-hint {
  font-size: 11px;
  color: var(--muted);
}

.switch {
  appearance: none;
  -webkit-appearance: none;
  width: 34px;
  height: 20px;
  border-radius: 999px;
  background: rgba(128, 128, 128, 0.35);
  position: relative;
  flex-shrink: 0;
  cursor: pointer;
  transition: background-color 150ms ease;
}

.switch::after {
  content: "";
  position: absolute;
  top: 2px;
  left: 2px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);
  transition: transform 150ms ease;
}

.switch:checked {
  background: var(--accent);
}

.switch:checked::after {
  transform: translateX(14px);
}

.select-input {
  padding: 4px 8px;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: var(--bg);
  color: var(--text);
  font: inherit;
  font-size: 12px;
  flex-shrink: 0;
}

.sync-bar-row {
  display: flex;
  gap: 8px;
  padding-top: 2px;
}

.btn-mini {
  flex: 1 1 0;
  padding: 5px 10px;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--bg);
  color: var(--text);
  font: inherit;
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 140ms ease, border-color 140ms ease, opacity 140ms ease;
}

.btn-mini:hover:not(:disabled) {
  background: var(--surface-hover);
  border-color: var(--accent);
}

.btn-mini:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.btn-mini-fit {
  flex: 0 0 auto;
  padding: 5px 11px;
}

.gh-token-box {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding-top: 2px;
}

.gh-token-box[hidden] {
  display: none;
}

.gh-token-row {
  display: flex;
  align-items: center;
  gap: 6px;
}

.token-input {
  flex: 1 1 auto;
  min-width: 0;
  padding: 5px 9px;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: var(--bg);
  color: var(--text);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11.5px;
}

.token-input:focus {
  outline: none;
  border-color: var(--accent);
}

.popup-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 11px;
  color: var(--muted);
  padding: 0 2px;
}

kbd {
  display: inline-block;
  padding: 1px 5px;
  border-radius: 4px;
  background: var(--kbd-bg);
  border: 1px solid var(--border);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 10.5px;
  color: var(--text);
}
```

### File: src/popup/popup.css
```css
/* Popup base: tokens, shell layout, header, status card & primary/secondary buttons */

:root {
  color-scheme: light dark;
  --bg: #f7f9fc;
  --card: #ffffff;
  --surface-hover: #e4eaf3;
  --border: rgba(31, 31, 31, 0.12);
  --text: #1f1f1f;
  --muted: #5f6368;
  --accent: #0b57d0;
  --accent-hover: #0842a0;
  --accent-fg: #ffffff;
  --danger: #b3261e;
  --ok: #146c2e;
  --warn: #b06000;
  --kbd-bg: #eef2f6;
}

@media (prefers-color-scheme: dark) {
  :root {
    --bg: #131314;
    --card: #1e1f20;
    --surface-hover: #333538;
    --border: rgba(227, 227, 227, 0.14);
    --text: #e3e3e3;
    --muted: #9aa0a6;
    --accent: #8ab4f8;
    --accent-hover: #aecbfa;
    --accent-fg: #062e6f;
    --danger: #f28b82;
    --ok: #81c995;
    --warn: #fdd663;
    --kbd-bg: #2b2d30;
  }
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  width: 336px;
  max-width: 100%;
  background: var(--bg);
  color: var(--text);
  font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  font-size: 13px;
  line-height: 1.4;
}

@media (pointer: coarse) {
  body {
    width: 100%;
  }
}

.popup-shell {
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.popup-header {
  display: flex;
  align-items: center;
  gap: 10px;
}

.brand-icon {
  border-radius: 8px;
  flex-shrink: 0;
}

.brand-text {
  flex: 1 1 auto;
  min-width: 0;
}

.brand-text h1 {
  margin: 0;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.subtitle {
  margin: 0;
  font-size: 11.5px;
  color: var(--muted);
}

.version-badge {
  font-size: 11px;
  font-weight: 600;
  color: var(--muted);
  padding: 2px 7px;
  border-radius: 999px;
  border: 1px solid var(--border);
}

.status-card {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.status-line {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
  font-size: 13px;
}

.status-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--muted);
  flex-shrink: 0;
}

.status-dot.ok {
  background: var(--ok);
}

.status-dot.warn {
  background: var(--warn);
}

.status-meta {
  margin: 0;
  font-size: 12px;
  color: var(--muted);
}

.status-meta:empty {
  display: none;
}

.status-actions {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 2px;
}

.status-actions-row {
  display: flex;
  gap: 6px;
}

.status-actions-row[hidden] {
  display: none;
}

.status-actions-row .btn {
  flex: 1 1 0;
}

.btn {
  width: 100%;
  padding: 8px 12px;
  border-radius: 999px;
  border: 1px solid transparent;
  font: inherit;
  font-weight: 600;
  font-size: 12.5px;
  cursor: pointer;
  transition: background-color 140ms ease, opacity 140ms ease;
}

.btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.btn-primary {
  background: var(--accent);
  color: var(--accent-fg);
}

.btn-primary:hover:not(:disabled) {
  background: var(--accent-hover);
}

.btn-secondary {
  background: transparent;
  color: var(--text);
  border-color: var(--border);
}

.btn-secondary:hover:not(:disabled) {
  background: rgba(128, 128, 128, 0.12);
}

.btn:focus-visible,
button:focus-visible,
select:focus-visible,
input:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation: none !important;
    transition: none !important;
  }
}
```

### File: src/popup/popup.html
```html
<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Groupir - Quality of Life for Gemini</title>
  <link rel="stylesheet" href="popup.css">
  <link rel="stylesheet" href="popup-controls.css">
</head>

<body>
  <div class="popup-shell">
    <header class="popup-header">
      <img class="brand-icon" src="../../icons/icon-48.png" alt="Groupir" width="32" height="32">
      <div class="brand-text">
        <h1>Groupir</h1>
        <p class="subtitle">Quality of Life · Gemini</p>
      </div>
      <span class="version-badge" id="version-badge">v1.5.0</span>
    </header>

    <section class="status-card" id="status-card">
      <div class="status-line">
        <span class="status-dot" id="status-dot"></span>
        <span class="status-text" id="status-text">Checking active tab…</span>
      </div>
      <p class="status-meta" id="status-meta"></p>
      <div class="status-actions" id="status-actions">
        <button type="button" class="btn btn-primary" id="btn-toggle-select" disabled>
          Enable multi-select
        </button>
        <button type="button" class="btn btn-secondary" id="btn-handoff" hidden title="Export final chat brief for Antigravity (Alt+Shift+H)">
          Send to Antigravity
        </button>
        <div class="status-actions-row" id="secondary-actions-row" hidden>
          <button type="button" class="btn btn-secondary" id="btn-new-folder" hidden>
            New folder
          </button>
          <button type="button" class="btn btn-secondary" id="btn-open-trash" hidden>
            Trash
          </button>
          <button type="button" class="btn btn-secondary" id="btn-secondary-action" hidden>
            Load more
          </button>
        </div>
      </div>
    </section>

    <section class="settings-section">
      <h2 data-i18n="popupSectionFolders">Folders &amp; Subfolders</h2>

      <label class="setting-row">
        <span class="setting-copy">
          <span class="setting-title" data-i18n="popupEnableFolders">Enable folders</span>
          <span class="setting-hint" data-i18n="popupEnableFoldersHint">Notion-style folders, subfolders, custom icons &amp; local instructions</span>
        </span>
        <input type="checkbox" id="opt-enable-folders" class="switch">
      </label>

      <label class="setting-row" id="row-hide-foldered">
        <span class="setting-copy">
          <span class="setting-title" data-i18n="popupHideFoldered">Hide filed chats from Recent</span>
          <span class="setting-hint" data-i18n="popupHideFolderedHint">Keep Recent uncluttered once organized</span>
        </span>
        <input type="checkbox" id="opt-hide-foldered" class="switch">
      </label>

      <label class="setting-row setting-row-select" id="row-folder-sort">
        <span class="setting-copy">
          <span class="setting-title" data-i18n="popupFolderOrder">Folder order</span>
          <span class="setting-hint" data-i18n="popupFolderOrderHint">Manual drag/arrows or alphabetical</span>
        </span>
        <select id="opt-folder-sort" class="select-input">
          <option value="manual" data-i18n="popupOrderManual">Manual</option>
          <option value="alpha-asc">A → Z</option>
          <option value="alpha-desc">Z → A</option>
        </select>
      </label>

      <label class="setting-row setting-row-select" id="row-sidebar-layout">
        <span class="setting-copy">
          <span class="setting-title" data-i18n="popupSidebarLayout">Sidebar layout</span>
          <span class="setting-hint" data-i18n="popupSidebarLayoutHint">Order of Folders, Trash &amp; Recent</span>
        </span>
        <select id="opt-sidebar-layout" class="select-input">
          <option value="folders-trash-recent">Folders · Trash · Recent</option>
          <option value="folders-recent-trash">Folders · Recent · Trash</option>
          <option value="recent-folders-trash">Recent · Folders · Trash</option>
        </select>
      </label>
    </section>

    <section class="settings-section">
      <h2 data-i18n="popupSectionTrash">Trash &amp; Auto-Purge</h2>

      <label class="setting-row">
        <span class="setting-copy">
          <span class="setting-title" data-i18n="popupEnableTrash">Move deletions to Trash</span>
          <span class="setting-hint" data-i18n="popupEnableTrashHint">Allow restoring deleted folders &amp; chats before permanent purge</span>
        </span>
        <input type="checkbox" id="opt-enable-trash" class="switch">
      </label>

      <label class="setting-row setting-row-select" id="row-trash-purge">
        <span class="setting-copy">
          <span class="setting-title" data-i18n="popupAutoPurge">Auto-purge after</span>
          <span class="setting-hint" data-i18n="popupAutoPurgeHint">Permanent deletion schedule</span>
        </span>
        <select id="opt-trash-purge" class="select-input">
          <option value="30m">30 min</option>
          <option value="1h" data-i18n="popupPurge1h">1 hour</option>
          <option value="1d" data-i18n="popupPurge1d">1 day</option>
          <option value="manual" data-i18n="popupPurgeManual">Manual only</option>
        </select>
      </label>
    </section>

    <section class="settings-section">
      <h2 data-i18n="popupSectionSync">Sync</h2>

      <label class="setting-row">
        <span class="setting-copy">
          <span class="setting-title" data-i18n="popupEnableSync">Enable Firefox Sync</span>
          <span class="setting-hint" id="sync-hint" data-brand-sync>Checking Firefox Sync…</span>
        </span>
        <input type="checkbox" id="opt-enable-sync" class="switch">
      </label>

      <div class="sync-bar-row" id="popup-sync-actions" hidden>
        <button type="button" class="btn-mini" id="btn-sync-now" data-i18n="popupSyncNow">Sync now</button>
      </div>

      <label class="setting-row">
        <span class="setting-copy">
          <span class="setting-title" data-i18n="popupGistSyncTitle">GitHub Gist Sync (Cross-Device)</span>
          <span class="setting-hint" id="gist-sync-hint">Private Secret Gist · Chrome, Firefox &amp; Android</span>
        </span>
        <input type="checkbox" id="opt-enable-gist-sync" class="switch">
      </label>

      <div class="gh-token-box" id="popup-gist-box" hidden>
        <div class="gh-token-row">
          <input
            type="password"
            id="opt-popup-gist-token"
            class="token-input"
            placeholder="GitHub token (Gists: Read &amp; Write)"
            autocomplete="off"
            spellcheck="false"
            aria-label="GitHub Gist Sync token"
          >
          <button type="button" class="btn-mini btn-mini-fit" id="btn-save-popup-gist-token" data-i18n="popupBtnSave">Save</button>
          <button type="button" class="btn-mini btn-mini-fit" id="btn-clear-popup-gist-token" data-i18n="popupBtnClear" hidden>Clear</button>
        </div>
        <span class="setting-hint" id="popup-gist-token-hint">Paste a GitHub token with Gists (Read &amp; Write) permission.</span>
        <div class="sync-bar-row">
          <button type="button" class="btn-mini" id="btn-gist-sync-now" data-i18n="popupGistSyncNow" disabled>Gist Sync now</button>
        </div>
      </div>
    </section>

    <section class="settings-section">
      <h2 data-i18n="popupSectionBackup">Backup &amp; Import</h2>
      <div class="setting-row">
        <span class="setting-copy">
          <span class="setting-title" data-i18n="popupBackupTitle">Portable JSON backup</span>
          <span class="setting-hint" id="backup-hint" data-i18n="popupBackupHint">Export or restore folders, Trash, prompts, tags &amp; settings</span>
        </span>
      </div>
      <div class="sync-bar-row">
        <button type="button" class="btn-mini" id="btn-open-backup" data-i18n="popupOpenBackup">Backup / Import…</button>
      </div>
    </section>

    <section class="settings-section">
      <h2 data-i18n="popupSectionGithub">GitHub Auto-Refresh</h2>

      <div class="gh-token-box" id="gh-repo-box">
        <span class="setting-title" data-i18n="popupLinkedRepo">Linked repository (active chat)</span>
        <div class="gh-token-row">
          <input
            type="url"
            id="opt-github-repo"
            class="token-input"
            placeholder="https://github.com/owner/repo"
            autocomplete="off"
            spellcheck="false"
            aria-label="Linked GitHub repository URL"
          >
          <button type="button" class="btn-mini btn-mini-fit" id="btn-save-gh-repo" data-i18n="popupBtnSave">Save</button>
          <button type="button" class="btn-mini btn-mini-fit" id="btn-clear-gh-repo" data-i18n="popupBtnClear" hidden>Clear</button>
        </div>
        <span class="setting-hint" id="gh-repo-hint">Open a Gemini chat to view or change its linked repo.</span>
      </div>

      <label class="setting-row">
        <span class="setting-copy">
          <span class="setting-title" data-i18n="popupAutoRefresh">Auto-refresh on push</span>
          <span class="setting-hint" id="gh-auto-hint">Checks api.github.com via ETag when tab is active</span>
        </span>
        <input type="checkbox" id="opt-github-auto" class="switch">
      </label>

      <div class="gh-token-box" id="gh-token-box" hidden>
        <div class="gh-token-row">
          <input
            type="password"
            id="opt-github-token"
            class="token-input"
            placeholder="GitHub token (private repos only)"
            autocomplete="off"
            spellcheck="false"
            aria-label="GitHub read-only token for private repositories"
          >
          <button type="button" class="btn-mini btn-mini-fit" id="btn-save-gh-token" data-i18n="popupBtnSave">Save</button>
          <button type="button" class="btn-mini btn-mini-fit" id="btn-clear-gh-token" data-i18n="popupBtnClear" hidden>Clear</button>
        </div>
        <span class="setting-hint" id="gh-token-hint">Optional — stored locally only (Contents: Read-only).</span>
      </div>
    </section>

    <section class="settings-section">
      <h2 data-i18n="popupSectionSelection">Selection &amp; Display</h2>

      <label class="setting-row">
        <span class="setting-copy">
          <span class="setting-title" data-i18n="popupExcludePinned">Exclude pinned conversations</span>
          <span class="setting-hint" data-i18n="popupExcludePinnedHint">Protects pinned chats from selection</span>
        </span>
        <input type="checkbox" id="opt-exclude-pinned" class="switch">
      </label>

      <label class="setting-row">
        <span class="setting-copy">
          <span class="setting-title" data-i18n="popupSidebarButton">Sidebar button</span>
          <span class="setting-hint" data-i18n="popupSidebarButtonHint">Show "Select" button next to Recent</span>
        </span>
        <input type="checkbox" id="opt-sidebar-trigger" class="switch">
      </label>

      <label class="setting-row">
        <span class="setting-copy">
          <span class="setting-title" data-i18n="popupTokenCounter">Live token counter</span>
          <span class="setting-hint" data-i18n="popupTokenCounterHint">Show estimated tokens for draft &amp; active chat</span>
        </span>
        <input type="checkbox" id="opt-token-counter" class="switch">
      </label>

      <label class="setting-row">
        <span class="setting-copy">
          <span class="setting-title" data-i18n="popupUsageLimits">Usage limits (5h / 7d)</span>
          <span class="setting-hint" data-i18n="popupUsageLimitsHint">Show live Gemini 5h &amp; weekly gauges in bottom dock</span>
        </span>
        <input type="checkbox" id="opt-usage-limits" class="switch">
      </label>

      <label class="setting-row setting-row-select">
        <span class="setting-copy">
          <span class="setting-title" data-i18n="popupReadingWidth">Reading width</span>
          <span class="setting-hint" data-i18n="popupReadingWidthHint">Expand chat width for code blocks &amp; tables</span>
        </span>
        <select id="opt-reading-width" class="select-input">
          <option value="standard" data-i18n="popupWidthStandard">Standard</option>
          <option value="wide" data-i18n="popupWidthWide">Wide</option>
          <option value="full" data-i18n="popupWidthFull">Full width</option>
        </select>
      </label>

      <label class="setting-row">
        <span class="setting-copy">
          <span class="setting-title" data-i18n="popupZenMode">Zen mode</span>
          <span class="setting-hint" data-i18n="popupZenModeHint">Hide sidebar &amp; distractions (Alt+Shift+Z)</span>
        </span>
        <input type="checkbox" id="opt-zen-mode" class="switch">
      </label>

      <label class="setting-row setting-row-select">
        <span class="setting-copy">
          <span class="setting-title" data-i18n="popupDeletionPace">Deletion pace</span>
          <span class="setting-hint" data-i18n="popupDeletionPaceHint">Delay between permanent deletions</span>
        </span>
        <select id="opt-delay" class="select-input">
          <option value="150">Turbo (150 ms)</option>
          <option value="300">Fast (300 ms)</option>
          <option value="450">Standard (450 ms)</option>
          <option value="800">Safe (800 ms)</option>
        </select>
      </label>

      <label class="setting-row">
        <span class="setting-copy">
          <span class="setting-title" data-i18n="popupDebugLogs">Debug logs</span>
          <span class="setting-hint" data-i18n="popupDebugLogsHint">Detailed logging in DevTools console (F12)</span>
        </span>
        <input type="checkbox" id="opt-debug" class="switch">
      </label>
    </section>

    <footer class="popup-footer">
      <span>Search: <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>K</kbd></span>
      <span>Select: <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd></span>
    </footer>
  </div>

  <script src="../shared/settings.js"></script>
  <script src="../shared/i18n.js"></script>
  <script src="../shared/icons.js"></script>
  <script src="../shared/dom.js"></script>
  <script src="../gemini/routes.js"></script>
  <script src="../shared/schema.js"></script>
  <script src="../shared/schema-trash.js"></script>
  <script src="../sync/compression.js"></script>
  <script src="../sync/extras.js"></script>
  <script src="../sync/merge.js"></script>
  <script src="../sync/pack.js"></script>
  <script src="../sync/codec.js"></script>
  <script src="../sync/backup.js"></script>
  <script src="../sync/storage-io.js"></script>
  <script src="../sync/backup-ops.js"></script>
  <script src="../sync/engine.js"></script>
  <script src="../sync/gist-engine.js"></script>
  <script src="tab-bridge.js"></script>
  <script src="settings-panel.js"></script>
  <script src="gist-panel.js"></script>
  <script src="github-panel.js"></script>
  <script src="popup.js"></script>
</body>

</html>
```

### File: src/popup/popup.js
```js
(() => {
  'use strict';

  const root = globalThis.Groupir;
  const { PopupTabBridge, PopupSettingsPanel, PopupGistPanel, PopupGithubPanel } = root.popup;

  const tabBridge = new PopupTabBridge();
  const settingsPanel = new PopupSettingsPanel(tabBridge);
  const gistPanel = new PopupGistPanel(tabBridge);
  const githubPanel = new PopupGithubPanel(tabBridge);

  tabBridge.init();
  settingsPanel.init();
  gistPanel.init();
  githubPanel.init();

  (async () => {
    await settingsPanel.load();
    await gistPanel.load();
    await githubPanel.load();
    await tabBridge.refreshTabStatus();
    githubPanel.syncFromTabStatus(tabBridge.currentStatus);
  })();
})();
```

### File: src/popup/settings-panel.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const api = root.extApi || (typeof browser !== 'undefined' ? browser : chrome);
  const settingsApi = root.settings;
  const syncEngine = root.syncEngine;

  function formatKb(bytes) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  class PopupSettingsPanel {
    constructor(tabBridge) {
      this.tabBridge = tabBridge;

      this.versionBadge = document.getElementById('version-badge');
      this.optEnableFolders = document.getElementById('opt-enable-folders');
      this.optHideFoldered = document.getElementById('opt-hide-foldered');
      this.rowHideFoldered = document.getElementById('row-hide-foldered');
      this.optFolderSort = document.getElementById('opt-folder-sort');
      this.rowFolderSort = document.getElementById('row-folder-sort');
      this.optSidebarLayout = document.getElementById('opt-sidebar-layout');
      this.rowSidebarLayout = document.getElementById('row-sidebar-layout');
      this.optEnableTrash = document.getElementById('opt-enable-trash');
      this.optTrashPurge = document.getElementById('opt-trash-purge');
      this.rowTrashPurge = document.getElementById('row-trash-purge');
      this.optEnableSync = document.getElementById('opt-enable-sync');
      this.syncHint = document.getElementById('sync-hint');
      this.syncActionsRow = document.getElementById('popup-sync-actions');
      this.btnSyncNow = document.getElementById('btn-sync-now');
      this.backupHint = document.getElementById('backup-hint');
      this.btnOpenBackup = document.getElementById('btn-open-backup');
      this.optExcludePinned = document.getElementById('opt-exclude-pinned');
      this.optSidebarTrigger = document.getElementById('opt-sidebar-trigger');
      this.optTokenCounter = document.getElementById('opt-token-counter');
      this.optUsageLimits = document.getElementById('opt-usage-limits');
      this.optReadingWidth = document.getElementById('opt-reading-width');
      this.optZenMode = document.getElementById('opt-zen-mode');
      this.optDelay = document.getElementById('opt-delay');
      this.optDebug = document.getElementById('opt-debug');
      this.isFirefoxAndroid =
        Boolean(root.i18n?.getBrowserBrand?.()?.isFirefox) && /Android/i.test(navigator.userAgent || '');
    }

    init() {
      const onChange = () => this.handleSettingChange();
      this.optEnableFolders.addEventListener('change', onChange);
      this.optHideFoldered.addEventListener('change', onChange);
      this.optFolderSort.addEventListener('change', onChange);
      this.optSidebarLayout.addEventListener('change', onChange);
      this.optEnableTrash.addEventListener('change', onChange);
      this.optTrashPurge.addEventListener('change', onChange);
      this.optEnableSync.addEventListener('change', async () => {
        await this.handleSettingChange();
        if (this.optEnableSync.checked) {
          await syncEngine.syncNow();
          await this.refreshSyncSummary();
        }
      });
      this.optExcludePinned.addEventListener('change', onChange);
      this.optSidebarTrigger.addEventListener('change', onChange);
      if (this.optTokenCounter) this.optTokenCounter.addEventListener('change', onChange);
      if (this.optUsageLimits) this.optUsageLimits.addEventListener('change', onChange);
      if (this.optReadingWidth) this.optReadingWidth.addEventListener('change', onChange);
      if (this.optZenMode) this.optZenMode.addEventListener('change', onChange);
      this.optDelay.addEventListener('change', onChange);
      this.optDebug.addEventListener('change', onChange);

      this.btnSyncNow.addEventListener('click', () => this._onSyncNow());
      this.btnOpenBackup.addEventListener('click', async () => {
        if (api.runtime && typeof api.runtime.openOptionsPage === 'function') {
          await api.runtime.openOptionsPage();
          window.close();
        }
      });
    }

    updateDependentControls() {
      const foldersOn = this.optEnableFolders.checked;
      this.optHideFoldered.disabled = !foldersOn;
      this.rowHideFoldered.classList.toggle('is-disabled', !foldersOn);
      this.optFolderSort.disabled = !foldersOn;
      this.rowFolderSort.classList.toggle('is-disabled', !foldersOn);

      const trashOn = this.optEnableTrash.checked;
      this.optTrashPurge.disabled = !trashOn;
      this.rowTrashPurge.classList.toggle('is-disabled', !trashOn);

      const hasSidebarSections = foldersOn || trashOn;
      this.optSidebarLayout.disabled = !hasSidebarSections;
      this.rowSidebarLayout.classList.toggle('is-disabled', !hasSidebarSections);

      const syncChecked = this.optEnableSync.checked;
      if (this.syncActionsRow) this.syncActionsRow.hidden = !syncChecked;
      this.btnSyncNow.disabled = !syncChecked || !syncEngine.hasSyncApi();
    }

    async refreshSyncSummary() {
      if (!syncEngine) return;
      const st = await syncEngine.getSyncStatus();
      this.optEnableSync.disabled = !st.available;
      if (this.syncActionsRow) this.syncActionsRow.hidden = !st.enabled;
      this.btnSyncNow.disabled = !st.available || !st.enabled;

      const thirtyDays = 30 * 24 * 60 * 60 * 1000;
      const backupDue = !st.lastBackupAt || Date.now() - st.lastBackupAt > thirtyDays;
      if (this.backupHint && backupDue) {
        this.backupHint.textContent = st.lastBackupAt
          ? 'Last JSON backup was over 30 days ago'
          : 'No JSON backup exported yet — recommended';
      }

      if (!st.available) {
        this.syncHint.textContent = 'Unavailable in this context';
      } else if (this.isFirefoxAndroid && st.enabled) {
        this.syncHint.textContent = 'Firefox Android: local-only (use Gist Sync)';
      } else if (!st.enabled) {
        this.syncHint.textContent = 'Paused on this device (local only)';
      } else if (st.lastError === 'quota_exceeded') {
        this.syncHint.textContent = `Quota exceeded (${formatKb(st.bytesUsed)} / 100 KB)`;
      } else if (st.lastError) {
        this.syncHint.textContent = `Sync warning: ${st.lastError}`;
      } else {
        this.syncHint.textContent = `${st.lastSyncAt ? 'Synced' : 'Active'} · ${formatKb(st.bytesUsed)} / ${formatKb(st.quotaBytes)} (${st.percentUsed}%)`;
      }
    }

    async load() {
      const manifest = api.runtime.getManifest ? api.runtime.getManifest() : null;
      if (manifest?.version && this.versionBadge) {
        this.versionBadge.textContent = `v${manifest.version}`;
      }

      const s = await settingsApi.load();
      this.optEnableFolders.checked = s.enableFolders;
      this.optHideFoldered.checked = s.hideFolderedFromRecent;
      this.optFolderSort.value = s.folderSortMode || 'manual';
      this.optSidebarLayout.value = s.sidebarLayout || 'folders-trash-recent';
      this.optEnableTrash.checked = s.enableTrash;
      this.optTrashPurge.value = s.trashAutoPurge;
      this.optEnableSync.checked = s.enableSync;
      this.optExcludePinned.checked = s.excludePinned;
      this.optSidebarTrigger.checked = s.showSidebarTrigger;
      if (this.optTokenCounter) this.optTokenCounter.checked = s.showTokenCounter !== false;
      if (this.optUsageLimits) this.optUsageLimits.checked = s.showUsageLimits !== false;
      if (this.optReadingWidth) this.optReadingWidth.value = s.readingWidth || 'standard';
      if (this.optZenMode) this.optZenMode.checked = Boolean(s.zenMode);
      this.optDelay.value = String([150, 300, 450, 800].includes(s.deleteDelayMs) ? s.deleteDelayMs : 450);
      this.optDebug.checked = s.debugLogs;
      this.updateDependentControls();
      await this.refreshSyncSummary();
    }

    async handleSettingChange() {
      this.updateDependentControls();
      const next = await settingsApi.save({
        enableFolders: this.optEnableFolders.checked,
        hideFolderedFromRecent: this.optHideFoldered.checked,
        folderSortMode: this.optFolderSort.value,
        sidebarLayout: this.optSidebarLayout.value,
        enableTrash: this.optEnableTrash.checked,
        trashAutoPurge: this.optTrashPurge.value,
        enableSync: this.optEnableSync.checked,
        excludePinned: this.optExcludePinned.checked,
        showSidebarTrigger: this.optSidebarTrigger.checked,
        showTokenCounter: this.optTokenCounter ? this.optTokenCounter.checked : true,
        showUsageLimits: this.optUsageLimits ? this.optUsageLimits.checked : true,
        readingWidth: this.optReadingWidth ? this.optReadingWidth.value : 'standard',
        zenMode: this.optZenMode ? this.optZenMode.checked : false,
        deleteDelayMs: Number(this.optDelay.value),
        debugLogs: this.optDebug.checked,
      });
      await this.tabBridge.syncSettingsToTab(next);
      await this.refreshSyncSummary();
    }

    async _onSyncNow() {
      this.btnSyncNow.disabled = true;
      this.btnSyncNow.textContent = 'Syncing…';
      const res = await syncEngine.syncNow();
      this.btnSyncNow.textContent = res.ok ? 'Synced' : 'Failed';
      await this.refreshSyncSummary();
      await this.tabBridge.refreshTabStatus();
      setTimeout(() => {
        this.btnSyncNow.textContent = root.i18n?.t?.('popupSyncNow', 'Sync now') || 'Sync now';
        this.updateDependentControls();
      }, 1500);
    }
  }

  root.popup = Object.assign(root.popup || {}, { PopupSettingsPanel });
})();
```

### File: src/popup/tab-bridge.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const api = root.extApi || (typeof browser !== 'undefined' ? browser : chrome);

  class PopupTabBridge {
    constructor() {
      this.statusDot = document.getElementById('status-dot');
      this.statusText = document.getElementById('status-text');
      this.statusMeta = document.getElementById('status-meta');
      this.btnToggleSelect = document.getElementById('btn-toggle-select');
      this.btnHandoff = document.getElementById('btn-handoff');
      this.secondaryActionsRow = document.getElementById('secondary-actions-row');
      this.btnNewFolder = document.getElementById('btn-new-folder');
      this.btnOpenTrash = document.getElementById('btn-open-trash');
      this.btnSecondary = document.getElementById('btn-secondary-action');

      this.activeTab = null;
      this.currentStatus = null;
      this.secondaryMode = null;
    }

    init() {
      this.btnToggleSelect.addEventListener('click', () => this._onToggleSelect());
      this.btnHandoff.addEventListener('click', () => this._dispatchAndClose('RGI_OPEN_HANDOFF'));
      this.btnNewFolder.addEventListener('click', () => this._dispatchAndClose('RGI_NEW_FOLDER'));
      this.btnOpenTrash.addEventListener('click', () => this._dispatchAndClose('RGI_OPEN_TRASH'));
      this.btnSecondary.addEventListener('click', () => this._onLoadMore());
    }

    _setStatus(state, text, meta = '') {
      this.statusDot.className = `status-dot${state ? ` ${state}` : ''}`;
      this.statusText.textContent = text;
      this.statusMeta.textContent = meta;
    }

    renderConnectedState(status) {
      this.currentStatus = status;
      const diag = status.diagnostics || {};
      const recent = diag.recentConversations ?? 0;
      const pinned = diag.pinnedConversations ?? 0;
      const foldersOn = Boolean(status.foldersEnabled);
      const folderCount = status.folderCount ?? 0;
      const trashOn = Boolean(status.trashEnabled);
      const trashCount = status.trashCount ?? 0;

      const metaParts = [`${recent} recent`];
      if (pinned > 0) metaParts.push(`${pinned} pinned`);
      if (foldersOn) metaParts.push(`${folderCount} folder${folderCount === 1 ? '' : 's'}`);
      if (trashOn && trashCount > 0) metaParts.push(`${trashCount} in Trash`);

      const busy = Boolean(status.isDeleting || status.isPurgingTrash);

      this._setStatus(
        'ok',
        status.selectionMode ? 'Selection mode active' : 'Connected to Gemini',
        metaParts.join(' · ')
      );

      this.btnToggleSelect.disabled = busy;
      this.btnToggleSelect.textContent = busy
        ? 'Deleting…'
        : status.selectionMode
          ? 'Exit selection mode'
          : 'Enable multi-select';

      this.secondaryMode = 'load-more';
      this.btnHandoff.hidden = false;
      this.btnHandoff.disabled = busy;
      this.secondaryActionsRow.hidden = false;
      this.btnNewFolder.hidden = !foldersOn;
      this.btnNewFolder.disabled = busy;

      this.btnOpenTrash.hidden = !trashOn;
      this.btnOpenTrash.disabled = busy;
      this.btnOpenTrash.textContent = trashCount > 0 ? `Trash (${trashCount})` : 'Trash';

      this.btnSecondary.hidden = false;
      this.btnSecondary.disabled = busy;
      this.btnSecondary.textContent = 'Load more';
    }

    async refreshTabStatus() {
      const tabs = await api.tabs.query({ active: true, currentWindow: true });
      this.activeTab = tabs && tabs.length > 0 ? tabs[0] : null;
      const url = this.activeTab?.url || '';
      const isGemini =
        /^https:\/\/gemini\.google\.com\//i.test(url) &&
        !/^https:\/\/gemini\.google\.com\/(faq|updates|policy|privacy|terms|about)(\/|$)/i.test(url);

      if (!isGemini) {
        this._setStatus(
          'warn',
          'Gemini tab not detected',
          'Open gemini.google.com/app to organize folders, use Trash, or bulk delete conversations.'
        );
        this.btnToggleSelect.disabled = false;
        this.btnToggleSelect.textContent = 'Open gemini.google.com/app';
        this.secondaryMode = null;
        this.btnHandoff.hidden = true;
        this.secondaryActionsRow.hidden = true;
        this.btnNewFolder.hidden = true;
        this.btnOpenTrash.hidden = true;
        this.btnSecondary.hidden = true;
        this.currentStatus = null;
        return;
      }

      try {
        const response = await api.tabs.sendMessage(this.activeTab.id, { type: 'RGI_GET_STATUS' });
        if (response && response.ok) {
          this.renderConnectedState(response);
          return;
        }
      } catch {
        // Content script not yet injected
      }

      this._setStatus(
        'warn',
        'Reload required on this tab',
        'This Gemini tab was open before the extension loaded.'
      );
      this.btnToggleSelect.disabled = false;
      this.btnToggleSelect.textContent = 'Reload Gemini tab';
      this.secondaryMode = null;
      this.btnHandoff.hidden = true;
      this.secondaryActionsRow.hidden = true;
      this.btnNewFolder.hidden = true;
      this.btnOpenTrash.hidden = true;
      this.btnSecondary.hidden = true;
      this.currentStatus = { needsReload: true };
    }

    async sendToActiveTab(payload) {
      if (!this.activeTab || !this.currentStatus || this.currentStatus.needsReload) return null;
      try {
        const resp = await api.tabs.sendMessage(this.activeTab.id, payload);
        if (resp && resp.ok) {
          this.renderConnectedState(resp);
        }
        return resp || null;
      } catch {
        return null;
      }
    }

    async syncSettingsToTab(nextSettings) {
      if (!this.activeTab || !this.currentStatus || this.currentStatus.needsReload) return;
      try {
        const resp = await api.tabs.sendMessage(this.activeTab.id, {
          type: 'RGI_UPDATE_SETTINGS',
          settings: nextSettings,
        });
        if (resp && resp.ok) {
          this.renderConnectedState(resp);
        }
      } catch {
        // Ignore if tab navigated away
      }
    }

    async _onToggleSelect() {
      if (!this.currentStatus) {
        await api.tabs.create({ url: 'https://gemini.google.com/app' });
        window.close();
        return;
      }
      if (this.currentStatus.needsReload && this.activeTab) {
        await api.tabs.reload(this.activeTab.id);
        window.close();
        return;
      }
      if (!this.activeTab) return;
      try {
        const resp = await api.tabs.sendMessage(this.activeTab.id, { type: 'RGI_TOGGLE_SELECTION' });
        if (resp && resp.ok) {
          this.renderConnectedState(resp);
          if (resp.selectionMode) window.close();
        }
      } catch {
        await this.refreshTabStatus();
      }
    }

    async _dispatchAndClose(type) {
      if (!this.activeTab) return;
      try {
        await api.tabs.sendMessage(this.activeTab.id, { type });
        window.close();
      } catch {
        await this.refreshTabStatus();
      }
    }

    async _onLoadMore() {
      if (this.secondaryMode !== 'load-more' || !this.activeTab) return;
      this.btnSecondary.disabled = true;
      this.btnSecondary.textContent = 'Loading…';
      try {
        const resp = await api.tabs.sendMessage(this.activeTab.id, { type: 'RGI_LOAD_MORE' });
        if (resp && resp.ok) this.renderConnectedState(resp);
      } catch {
        await this.refreshTabStatus();
      }
    }
  }

  root.popup = Object.assign(root.popup || {}, { PopupTabBridge });
})();
```

### File: src/shared/dom.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
  const SAFE_CONV_KEY_RE = /^[a-zA-Z0-9_:-]{1,128}$/;

  let debugEnabled = false;

  function setDebug(enabled) {
    debugEnabled = Boolean(enabled);
  }

  function log(level, ...args) {
    if (level === 'debug' && !debugEnabled) return;
    const fn = console[level] || console.log;
    fn.call(console, '[Groupir]', ...args);
  }

  function normalizeText(value) {
    if (!value) return '';
    return String(value)
      .replace(/[\u200B-\u200D\uFEFF]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase();
  }

  function isSafeKey(key) {
    return typeof key === 'string' && key.length > 0 && !FORBIDDEN_KEYS.has(key);
  }

  function createSafeMap() {
    return Object.create(null);
  }

  function canonicalKey(convIdOrRaw) {
    if (!convIdOrRaw) return '';
    const str = String(convIdOrRaw).trim();
    if (!str) return '';
    const normalized = str.startsWith('dom:')
      ? str
      : str.replace(/^(href:|jslog:c_|jslog:|attr:)/, '').replace(/^c_/, '');
    if (!isSafeKey(normalized) || !SAFE_CONV_KEY_RE.test(normalized)) {
      return '';
    }
    return normalized;
  }

  function isPersistableConvKey(convIdOrRaw) {
    const key = canonicalKey(convIdOrRaw);
    return key && !key.startsWith('dom:') ? key : '';
  }

  function isTypingTarget(node = document.activeElement) {
    if (!node) return false;
    return node.tagName === 'INPUT' || node.tagName === 'TEXTAREA' || Boolean(node.isContentEditable);
  }

  function el(tag, options = {}, children = []) {
    const node = document.createElement(tag);
    if (options.className) node.className = options.className;
    if (options.id) node.id = options.id;
    if (options.text !== undefined) node.textContent = String(options.text);

    if (options.attrs) {
      for (const [key, val] of Object.entries(options.attrs)) {
        if (/^on/i.test(key)) continue;
        if (val !== undefined && val !== null && val !== false) {
          node.setAttribute(key, val === true ? '' : String(val));
        }
      }
    }
    if (options.dataset) {
      for (const [key, val] of Object.entries(options.dataset)) {
        if (val !== undefined && val !== null) {
          node.dataset[key] = String(val);
        }
      }
    }
    if (options.style) {
      Object.assign(node.style, options.style);
    }
    if (options.events) {
      for (const [eventName, handler] of Object.entries(options.events)) {
        node.addEventListener(eventName, handler);
      }
    }

    const list = Array.isArray(children) ? children : [children];
    for (const child of list) {
      if (child === null || child === undefined || child === false) continue;
      if (typeof child === 'string' || typeof child === 'number') {
        node.appendChild(document.createTextNode(String(child)));
      } else {
        node.appendChild(child);
      }
    }
    return node;
  }

  function svgIcon(paths, size = 18, viewBox = '0 0 24 24') {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', viewBox);
    svg.setAttribute('width', String(size));
    svg.setAttribute('height', String(size));
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('fill', 'currentColor');
    svg.classList.add('rgi-svg-icon');

    const pathList = Array.isArray(paths) ? paths : [paths];
    for (const entry of pathList) {
      const path = document.createElementNS(SVG_NS, 'path');
      if (typeof entry === 'string') {
        path.setAttribute('d', entry);
      } else if (entry && typeof entry === 'object') {
        for (const [k, v] of Object.entries(entry)) {
          path.setAttribute(k, String(v));
        }
      }
      svg.appendChild(path);
    }
    return svg;
  }

  function isVisible(element) {
    if (!element || !element.isConnected) return false;
    const style = window.getComputedStyle(element);
    if (style.display === 'none' || style.visibility === 'hidden') return false;
    const stealth = document.documentElement.classList.contains('rgi-stealth-deleting');
    if (!stealth && parseFloat(style.opacity) === 0) return false;
    const rect = element.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
  }

  function isAttachedAndDisplayed(element) {
    if (!element || !element.isConnected) return false;
    const style = window.getComputedStyle(element);
    return style.display !== 'none' && style.visibility !== 'hidden';
  }

  root.dom = Object.assign(root.dom || {}, {
    setDebug,
    log,
    normalizeText,
    isSafeKey,
    createSafeMap,
    canonicalKey,
    isPersistableConvKey,
    isTypingTarget,
    el,
    svgIcon,
    isVisible,
    isAttachedAndDisplayed,
  });
})();
```

### File: src/shared/events.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { log } = root.dom;

  function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  const CHAT_STREAM_CONTAINER_SELECTOR =
    'main, chat-window, model-response, user-query, [data-test-id="chat-history-container"], message-content';

  function isInsideChatStream(node) {
    if (!(node instanceof Element)) return false;
    if (node === document.body || node === document.documentElement) return false;
    return Boolean(node.closest(CHAT_STREAM_CONTAINER_SELECTOR));
  }

  function hasExternalMutations(mutations, isOwnedFn, options = {}) {
    const { ignoreMainChat = false } = options;
    for (const m of mutations) {
      if (isOwnedFn(m.target)) continue;
      if (ignoreMainChat && isInsideChatStream(m.target)) continue;
      if (m.type === 'childList') {
        const touched = [...m.addedNodes, ...m.removedNodes];
        const allOwned =
          touched.length > 0 &&
          touched.every((node) => node instanceof Element && isOwnedFn(node));
        if (allOwned) continue;
      }
      return true;
    }
    return false;
  }

  function waitFor(predicate, options = {}) {
    const {
      timeoutMs = 3000,
      intervalMs = 60,
      observeTarget = document.body,
      shouldAbort = null,
    } = options;

    return new Promise((resolve) => {
      let settled = false;
      let timerId = null;
      let intervalId = null;
      let observer = null;

      const finish = (value) => {
        if (settled) return;
        settled = true;
        if (timerId !== null) clearTimeout(timerId);
        if (intervalId !== null) clearInterval(intervalId);
        if (observer) observer.disconnect();
        resolve(value);
      };

      const check = () => {
        if (shouldAbort && shouldAbort()) {
          finish(null);
          return;
        }
        try {
          const result = predicate();
          if (result) finish(result);
        } catch (err) {
          log('debug', 'waitFor predicate error:', err);
        }
      };

      check();
      if (settled) return;

      if (observeTarget && typeof MutationObserver !== 'undefined') {
        observer = new MutationObserver(check);
        observer.observe(observeTarget, {
          childList: true,
          subtree: true,
          attributes: true,
          attributeFilter: ['class', 'style', 'aria-hidden', 'aria-expanded', 'disabled'],
        });
      }

      intervalId = setInterval(check, intervalMs);
      timerId = setTimeout(() => finish(null), timeoutMs);
    });
  }

  function simulateHover(targets) {
    const list = Array.isArray(targets) ? targets : [targets];
    for (const target of list) {
      if (!target || !target.isConnected) continue;
      const rect = target.getBoundingClientRect();
      const clientX = Math.round(rect.left + Math.max(4, rect.width / 2));
      const clientY = Math.round(rect.top + Math.max(4, rect.height / 2));

      const mouseInit = { bubbles: true, cancelable: true, view: window, clientX, clientY };
      const nonBubblingInit = { bubbles: false, cancelable: false, view: window, clientX, clientY };

      if (typeof PointerEvent !== 'undefined') {
        target.dispatchEvent(new PointerEvent('pointerover', { ...mouseInit, pointerType: 'mouse' }));
        target.dispatchEvent(new PointerEvent('pointerenter', { ...nonBubblingInit, pointerType: 'mouse' }));
        target.dispatchEvent(new PointerEvent('pointermove', { ...mouseInit, pointerType: 'mouse' }));
      }
      target.dispatchEvent(new MouseEvent('mouseover', mouseInit));
      target.dispatchEvent(new MouseEvent('mouseenter', nonBubblingInit));
      target.dispatchEvent(new MouseEvent('mousemove', mouseInit));
    }
  }

  function robustClick(element) {
    if (!element || !element.isConnected) return false;
    const rect = element.getBoundingClientRect();
    const clientX = Math.round(rect.left + Math.max(2, rect.width / 2));
    const clientY = Math.round(rect.top + Math.max(2, rect.height / 2));

    const common = {
      bubbles: true,
      cancelable: true,
      view: window,
      button: 0,
      buttons: 1,
      clientX,
      clientY,
    };

    try {
      if (typeof PointerEvent !== 'undefined') {
        element.dispatchEvent(new PointerEvent('pointerdown', { ...common, pointerType: 'mouse' }));
      }
      element.dispatchEvent(new MouseEvent('mousedown', common));
      if (typeof PointerEvent !== 'undefined') {
        element.dispatchEvent(new PointerEvent('pointerup', { ...common, buttons: 0, pointerType: 'mouse' }));
      }
      element.dispatchEvent(new MouseEvent('mouseup', { ...common, buttons: 0 }));
      element.click();
      return true;
    } catch (err) {
      log('warn', 'robustClick failed:', err);
      try {
        element.click();
        return true;
      } catch {
        return false;
      }
    }
  }

  root.dom = Object.assign(root.dom || {}, {
    sleep,
    hasExternalMutations,
    waitFor,
    simulateHover,
    robustClick,
  });
})();
```

### File: src/shared/feedback.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon } = root.dom;
  const UI_ICONS = root.icons.UI;

  function parseRgbLuminance(colorStr) {
    if (!colorStr) return null;
    const match = colorStr.match(/rgba?\(\s*(\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\s*\)/i);
    if (!match) return null;
    const alpha = match[4] !== undefined ? parseFloat(match[4]) : 1;
    if (alpha === 0) return null;
    const r = parseInt(match[1], 10);
    const g = parseInt(match[2], 10);
    const b = parseInt(match[3], 10);
    return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  }

  function detectDarkTheme() {
    const html = document.documentElement;
    const body = document.body;
    if (
      body?.classList.contains('dark-theme') ||
      html?.classList.contains('dark-theme') ||
      html?.getAttribute('data-theme') === 'dark' ||
      body?.getAttribute('data-theme') === 'dark'
    ) {
      return true;
    }
    if (
      body?.classList.contains('light-theme') ||
      html?.classList.contains('light-theme') ||
      html?.getAttribute('data-theme') === 'light'
    ) {
      return false;
    }

    const candidates = [
      document.querySelector('bard-sidenav'),
      document.querySelector('side-navigation-content'),
      body,
      html,
    ];
    for (const node of candidates) {
      if (!node) continue;
      const lum = parseRgbLuminance(window.getComputedStyle(node).backgroundColor);
      if (lum !== null) return lum < 0.5;
    }
    return Boolean(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
  }

  function syncTheme() {
    const dark = detectDarkTheme();
    document.documentElement.classList.toggle('rgi-theme-dark', dark);
    document.documentElement.classList.toggle('rgi-theme-light', !dark);
    return dark;
  }

  let activeToastEl = null;
  let activeToastTimer = null;

  function showToast(message, variant = 'info', durationMs = 4000) {
    if (activeToastTimer) {
      clearTimeout(activeToastTimer);
      activeToastTimer = null;
    }
    if (activeToastEl && activeToastEl.isConnected) {
      activeToastEl.remove();
    }

    const iconPath =
      variant === 'success'
        ? UI_ICONS.check
        : variant === 'error'
          ? UI_ICONS.error
          : UI_ICONS.info;

    const badge = el(
      'span',
      {
        className: `rgi-toast-badge rgi-toast-badge-${variant}`,
        attrs: { 'aria-hidden': 'true' },
      },
      [svgIcon(iconPath, 14)]
    );

    activeToastEl = el(
      'div',
      {
        className: `rgi-toast rgi-toast-${variant}`,
        attrs: { role: 'status', 'aria-live': 'polite' },
        dataset: { rgiOwned: 'true' },
      },
      [
        badge,
        el('span', { className: 'rgi-toast-text', text: message }),
        el(
          'button',
          {
            className: 'rgi-icon-btn rgi-toast-close',
            attrs: {
              type: 'button',
              title: 'Dismiss',
              'aria-label': 'Dismiss notification',
            },
            events: {
              click: () => {
                if (activeToastEl) activeToastEl.remove();
              },
            },
          },
          [svgIcon(UI_ICONS.close, 15)]
        ),
      ]
    );

    document.body.appendChild(activeToastEl);
    activeToastTimer = setTimeout(() => {
      if (activeToastEl && activeToastEl.isConnected) {
        activeToastEl.remove();
      }
    }, durationMs);
  }

  function ensureBottomDock() {
    if (!document.body) return null;
    let dock = document.querySelector('.rgi-bottom-dock[data-rgi-owned="true"]');
    if (!dock) {
      const usageSlot = el('span', { className: 'rgi-telemetry-slot', dataset: { rgiSlot: 'usage' } });
      const sep = el('span', { className: 'rgi-telemetry-sep', attrs: { 'aria-hidden': 'true' } });
      const tokensSlot = el('span', { className: 'rgi-telemetry-slot', dataset: { rgiSlot: 'tokens' } });
      const telemetry = el(
        'div',
        { className: 'rgi-telemetry-pill', dataset: { rgiOwned: 'true' }, attrs: { hidden: true } },
        [usageSlot, sep, tokensSlot]
      );
      dock = el('div', { className: 'rgi-bottom-dock', dataset: { rgiOwned: 'true' } }, [telemetry]);
      document.body.appendChild(dock);
    }
    return {
      dock,
      telemetry: dock.querySelector('.rgi-telemetry-pill'),
      usageSlot: dock.querySelector('[data-rgi-slot="usage"]'),
      sep: dock.querySelector('.rgi-telemetry-sep'),
      tokensSlot: dock.querySelector('[data-rgi-slot="tokens"]'),
    };
  }

  function syncTelemetryDock() {
    const refs = ensureBottomDock();
    if (!refs || !refs.telemetry) return;
    const hasUsage = Boolean(refs.usageSlot?.firstElementChild && !refs.usageSlot.firstElementChild.hidden);
    const hasTokens = Boolean(refs.tokensSlot?.firstElementChild && !refs.tokensSlot.firstElementChild.hidden);
    refs.usageSlot.hidden = !hasUsage;
    refs.tokensSlot.hidden = !hasTokens;
    refs.sep.hidden = !(hasUsage && hasTokens);
    refs.telemetry.hidden = !(hasUsage || hasTokens);
  }

  root.dom = Object.assign(root.dom || {}, {
    detectDarkTheme,
    syncTheme,
    showToast,
    ensureBottomDock,
    syncTelemetryDock,
  });
})();
```

### File: src/shared/i18n.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});

  function getBrowserBrand() {
    const api = root.extApi || (typeof browser !== 'undefined' ? browser : typeof chrome !== 'undefined' ? chrome : null);
    let extUrl = '';
    try {
      extUrl = api?.runtime?.getURL ? api.runtime.getURL('') : '';
    } catch {
      extUrl = '';
    }
    const isFirefox =
      extUrl.startsWith('moz-extension://') ||
      (!extUrl && typeof browser !== 'undefined' && /firefox/i.test(navigator?.userAgent || ''));
    return isFirefox
      ? {
          isFirefox: true,
          browserName: 'Firefox',
          syncName: 'Firefox Sync',
          accountName: 'Firefox Account',
          syncToggleName: 'Add-ons',
        }
      : {
          isFirefox: false,
          browserName: 'Chrome',
          syncName: 'Chrome Sync',
          accountName: 'Google Account',
          syncToggleName: 'Extensions',
        };
  }

  function applyBrand(text, brand = getBrowserBrand()) {
    if (!text || brand.isFirefox) return text;
    return String(text)
      .replace(/Firefox Sync/g, brand.syncName)
      .replace(/Firefox Account/g, brand.accountName)
      .replace(/compte Firefox/gi, 'compte Google')
      .replace(/Firefox devices/g, `${brand.browserName} devices`)
      .replace(/appareils Firefox/gi, `appareils ${brand.browserName}`);
  }

  function t(key, fallback = '') {
    const api = root.extApi || (typeof browser !== 'undefined' ? browser : typeof chrome !== 'undefined' ? chrome : null);
    if (api?.i18n?.getMessage) {
      try {
        const msg = api.i18n.getMessage(key);
        if (msg) return applyBrand(msg);
      } catch {
        // Fallback below
      }
    }
    return applyBrand(fallback || key);
  }

  function localizeDocument(doc = document) {
    if (!doc?.querySelectorAll) return;
    const api = root.extApi || (typeof browser !== 'undefined' ? browser : typeof chrome !== 'undefined' ? chrome : null);
    const uiLang = (api?.i18n?.getUILanguage?.() || navigator?.language || 'en').split('-')[0].toLowerCase();
    if (doc.documentElement && uiLang) {
      doc.documentElement.lang = uiLang;
    }
    const brand = getBrowserBrand();
    for (const node of doc.querySelectorAll('[data-i18n]')) {
      const key = node.getAttribute('data-i18n');
      if (!key) continue;
      const localized = t(key, node.textContent || '');
      if (localized) node.textContent = localized;
    }
    for (const node of doc.querySelectorAll('[data-brand-sync]')) {
      if (node.textContent) {
        node.textContent = applyBrand(node.textContent, brand);
      }
      if (node.hasAttribute('title')) {
        node.setAttribute('title', applyBrand(node.getAttribute('title'), brand));
      }
      if (node.hasAttribute('aria-label')) {
        node.setAttribute('aria-label', applyBrand(node.getAttribute('aria-label'), brand));
      }
    }
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => localizeDocument(document), { once: true });
    } else {
      localizeDocument(document);
    }
  }

  root.i18n = { t, localizeDocument, getBrowserBrand, applyBrand };
})();
```

### File: src/shared/icons.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});

  // Shared 24x24 Material SVG icon paths used across all Groupir UI modules
  const UI_ICONS = {
    check: 'M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z',
    minus: 'M5 11h14v2H5z',
    plus: 'M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z',
    close: 'M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z',
    info: 'M11 7h2v2h-2zm0 4h2v6h-2zm1-9C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z',
    error: 'M11 15h2v2h-2zm0-8h2v6h-2zm.99-5C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z',
    chevronRight: 'M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z',
    chevronDown: 'M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z',
    more: 'M6 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm12 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-6 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z',
    checklist: 'M22 7h-9v2h9V7zm0 8h-9v2h9v-2zM5.54 11 2 7.46l1.41-1.41 2.12 2.12 4.24-4.24 1.41 1.41L5.54 11zm0 8L2 15.46l1.41-1.41 2.12 2.12 4.24-4.24 1.41 1.41L5.54 19z',
    swap: 'M6.99 11 3 15l3.99 4v-3H14v-2H6.99v-3zM21 9l-3.99-4v3H10v2h7.01v3L21 9z',
    loadMore: 'M12 4v12.17l-5.59-5.58L5 12l7 7 7-7-1.41-1.41L13 16.17V4h-1z',
    stop: 'M6 6h12v12H6z',
    trash: 'M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z',
    trashOutline: 'M16 9v10H8V9h8m-1.5-6h-5l-1 1H5v2h14V4h-3.5l-1-1zM18 7H6v12c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7z',
    restore: 'M13 3a9 9 0 0 0-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42A8.954 8.954 0 0 0 13 21a9 9 0 0 0 0-18zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z',
    folder: 'M10 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z',
    newFolder: 'M20 6h-8l-2-2H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-1 8h-3v3h-2v-3h-3v-2h3V9h2v3h3v2z',
    folderMove: 'M20 6h-8l-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-6 12v-3h-4v-2h4v-3l4 4-4 4z',
    unfile: 'M20 6h-8l-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-2 9H6v-2h12v2z',
    note: 'M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z',
    chat: 'M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10H7v-2h10v2zm-4 4H7v-2h6v2zm4-8H7V7h10v2z',
    pipette: 'M20.71 5.63l-2.34-2.34a1 1 0 0 0-1.41 0l-3.12 3.12-1.93-1.91-1.41 1.41 1.42 1.42L3 16.25V21h4.75l8.92-8.92 1.42 1.42 1.41-1.41-1.92-1.92 3.12-3.12c.4-.4.4-1.03.01-1.42zM6.92 19 5 17.08l8.06-8.06 1.92 1.92L6.92 19z',
    spark: 'M12 2 14.4 9.6 22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4L12 2z',
    copy: 'M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z',
    download: 'M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z',
    upload: 'M9 16h6v-6h4l-7-7-7 7h4zm-4 2h14v2H5z',
    sort: 'M3 18h6v-2H3v2zM3 6v2h18V6H3zm0 7h12v-2H3v2z',
    arrowUp: 'M7.41 15.41 12 10.83l4.59 4.58L18 14l-6-6-6 6z',
    arrowDown: 'M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z',
    pause: 'M6 19h4V5H6v14zm8-14v14h4V5h-4z',
    play: 'M8 5v14l11-7z',
    refresh: 'M17.65 6.35A7.958 7.958 0 0 0 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08A5.99 5.99 0 0 1 12 18c-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z',
    fork: 'M6 3a3 3 0 1 0 2 5.24V11a3 3 0 0 0 3 3h2v2.76a3 3 0 1 0 2 0V14a2 2 0 0 0-2-2h-2a1 1 0 0 1-1-1V8.24A3 3 0 0 0 6 3zm12 0a3 3 0 1 0-1 5.83V10a1 1 0 0 1-1 1h-3v2h3a3 3 0 0 0 3-3V8.83A3 3 0 0 0 18 3z',
    edit: 'M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1.003 1.003 0 0 0 0-1.42l-2.34-2.34a1.003 1.003 0 0 0-1.42 0l-1.83 1.83 3.75 3.75 1.84-1.82z',
  };

  // Curated 16-color palette for folders (plus native custom color picker in UI)
  const FOLDER_COLORS = [
    { name: 'Blue', hex: '#2e75cc' },
    { name: 'Indigo', hex: '#4f46e5' },
    { name: 'Violet', hex: '#8957e5' },
    { name: 'Pink', hex: '#db2777' },
    { name: 'Rose', hex: '#e11d48' },
    { name: 'Red', hex: '#dc2626' },
    { name: 'Orange', hex: '#ea580c' },
    { name: 'Amber', hex: '#d97706' },
    { name: 'Gold', hex: '#ca8a04' },
    { name: 'Lime', hex: '#65a30d' },
    { name: 'Green', hex: '#2e8540' },
    { name: 'Emerald', hex: '#059669' },
    { name: 'Teal', hex: '#0d9488' },
    { name: 'Cyan', hex: '#0891b2' },
    { name: 'Slate', hex: '#64748b' },
    { name: 'Charcoal', hex: '#475569' },
  ];

  const BADGE_STYLES = [
    { id: 'filled', label: 'Filled' },
    { id: 'soft', label: 'Soft' },
    { id: 'outline', label: 'Outline' },
  ];

  const QUICK_EMOJIS = [
    '📁', '🚀', '💻', '🧠', '📚', '💼', '⚡', '🎨',
    '🔬', '📝', '🎯', '🌍', '💡', '🛠️', '📊', '🔥',
    '⭐', '❤️', '🎵', '📷', '🏠', '✈️', '🎮', '🔒',
  ];

  // Curated vector icon library (24x24 Material paths) for folder badges
  const VECTOR_ICONS = [
    { id: 'folder', label: 'Folder', path: UI_ICONS.folder },
    { id: 'code', label: 'Code', path: 'M9.4 16.6 4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0 4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z' },
    { id: 'terminal', label: 'Terminal', path: 'M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 14H4V8h16v10zm-2-1h-6v-2h6v2zM7.5 17l-1.41-1.41L8.67 13l-2.59-2.59L7.5 9l4 4-4 4z' },
    { id: 'spark', label: 'Spark', path: 'M12 2 14.4 9.6 22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4L12 2z' },
    { id: 'rocket', label: 'Rocket', path: 'M12 2c3.5 2 5 5.5 5 10l2 2v3l-4-1-3 3-3-3-4 1v-3l2-2c0-4.5 1.5-8 5-10zm0 5a2 2 0 1 0 0 4 2 2 0 0 0 0-4z' },
    { id: 'briefcase', label: 'Work', path: 'M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z' },
    { id: 'book', label: 'Book', path: 'M18 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 4h5v8l-2.5-1.5L6 12V4z' },
    { id: 'bulb', label: 'Ideas', path: 'M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7z' },
    { id: 'star', label: 'Star', path: 'M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z' },
    { id: 'heart', label: 'Favorite', path: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z' },
    { id: 'bolt', label: 'Fast', path: 'M7 2v11h3v9l7-12h-4l4-8z' },
    { id: 'globe', label: 'Web', path: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z' },
    { id: 'chart', label: 'Analytics', path: 'M5 9.2h3V19H5zM10.6 5h2.8v14h-2.8zm5.6 8H19v6h-2.8z' },
    { id: 'palette', label: 'Design', path: 'M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16c2.76 0 5-2.24 5-5 0-4.42-4.03-8-9-8zm-5.5 9c-.83 0-1.5-.67-1.5-1.5S5.67 9 6.5 9 8 9.67 8 10.5 7.33 12 6.5 12zm3-4C8.67 8 8 7.33 8 6.5S8.67 5 9.5 5s1.5.67 1.5 1.5S10.33 8 9.5 8zm5 0c-.83 0-1.5-.67-1.5-1.5S13.67 5 14.5 5s1.5.67 1.5 1.5S15.33 8 14.5 8zm3 4c-.83 0-1.5-.67-1.5-1.5S16.67 9 17.5 9s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z' },
    { id: 'wrench', label: 'Tools', path: 'M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z' },
    { id: 'lock', label: 'Private', path: 'M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z' },
    { id: 'bookmark', label: 'Saved', path: 'M17 3H7c-1.1 0-1.99.9-1.99 2L5 21l7-3 7 3V5c0-1.1-.9-2-2-2z' },
    { id: 'school', label: 'Study', path: 'M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82zM12 3 1 9l11 6 9-4.91V17h2V9L12 3z' },
    { id: 'music', label: 'Media', path: 'M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z' },
    { id: 'home', label: 'Home', path: 'M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z' },
  ];

  const VECTOR_ICON_MAP = new Map(VECTOR_ICONS.map((v) => [v.id, v.path]));
  const VALID_BADGE_STYLES = new Set(BADGE_STYLES.map((b) => b.id));
  const HEX_COLOR_RE = /^#[0-9a-f]{6}$/i;

  function sanitizeHexColor(value, fallback = FOLDER_COLORS[0].hex) {
    return typeof value === 'string' && HEX_COLOR_RE.test(value) ? value : fallback;
  }

  function sanitizeBadgeStyle(value, fallback = 'filled') {
    return typeof value === 'string' && VALID_BADGE_STYLES.has(value) ? value : fallback;
  }

  function sanitizeIconValue(str) {
    const trimmed = String(str || '').trim();
    if (!trimmed) return '';
    if (trimmed.startsWith('svg:')) {
      const key = trimmed.slice(4);
      return VECTOR_ICON_MAP.has(key) ? `svg:${key}` : '';
    }
    return Array.from(trimmed).slice(0, 2).join('');
  }

  root.icons = {
    UI: UI_ICONS,
    FOLDER_COLORS,
    BADGE_STYLES,
    QUICK_EMOJIS,
    VECTOR_ICONS,
    VECTOR_ICON_MAP,
    sanitizeHexColor,
    sanitizeBadgeStyle,
    sanitizeIconValue,
  };
})();
```

### File: src/shared/modal.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon } = root.dom;
  const UI_ICONS = root.icons.UI;

  // Builds a consistent Material 3 modal header (tinted icon badge, title/subtitle, optional right slot & close button)
  function buildModalHeader({
    titleId,
    title,
    subtitle = '',
    icon = null,
    iconNode = null,
    badgeVariant = 'accent',
    rightSlot = null,
    onClose = null,
    closeDisabled = false,
  }) {
    const leading = iconNode
      ? iconNode
      : icon
        ? el(
            'span',
            {
              className: `rgi-modal-head-icon rgi-modal-head-icon-${badgeVariant}`,
              attrs: { 'aria-hidden': 'true' },
            },
            [svgIcon(icon, 18)]
          )
        : null;

    const copyChildren = [
      el('h2', {
        id: titleId,
        className: 'rgi-modal-title',
        text: title,
      }),
    ];
    if (subtitle) {
      copyChildren.push(el('p', { className: 'rgi-modal-subtitle', text: subtitle }));
    }

    const rightChildren = [];
    if (rightSlot) rightChildren.push(rightSlot);
    if (typeof onClose === 'function') {
      rightChildren.push(
        el(
          'button',
          {
            className: 'rgi-icon-btn rgi-modal-close',
            attrs: {
              type: 'button',
              title: 'Close',
              'aria-label': 'Close dialog',
              disabled: closeDisabled,
            },
            events: { click: onClose },
          },
          [svgIcon(UI_ICONS.close, 16)]
        )
      );
    }

    return el('div', { className: 'rgi-modal-head' }, [
      el('div', { className: 'rgi-modal-head-main' }, [
        leading,
        el('div', { className: 'rgi-modal-head-copy' }, copyChildren),
      ]),
      rightChildren.length > 0 ? el('div', { className: 'rgi-modal-head-right' }, rightChildren) : null,
    ]);
  }

  const FOCUSABLE_SELECTOR =
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

  // Builds a consistent Material 3 backdrop + dialog container with click-outside dismissal & keyboard focus trap
  function createModalDialog({
    titleId,
    dialogClass = '',
    onClose = null,
    canDismiss = null,
    children = [],
  }) {
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const dialog = el(
      'div',
      {
        className: `rgi-modal${dialogClass ? ` ${dialogClass}` : ''}`,
        attrs: {
          role: 'dialog',
          'aria-modal': 'true',
          'aria-labelledby': titleId,
          tabindex: '-1',
        },
        dataset: { rgiOwned: 'true' },
        events: { click: (e) => e.stopPropagation() },
      },
      children
    );

    const backdrop = el(
      'div',
      {
        className: 'rgi-modal-backdrop',
        dataset: { rgiOwned: 'true' },
        events: {
          click: () => {
            if (typeof onClose !== 'function') return;
            if (typeof canDismiss === 'function' && !canDismiss()) return;
            onClose();
          },
        },
      },
      [dialog]
    );

    const isTopmostModal = () => {
      const all = document.querySelectorAll('.rgi-modal-backdrop');
      return all.length > 0 && all[all.length - 1] === backdrop;
    };

    const onDocKeyDown = (e) => {
      if (!backdrop.isConnected || !isTopmostModal()) return;
      if (e.key === 'Escape' && e.isTrusted) {
        if (typeof canDismiss === 'function' && !canDismiss()) return;
        if (typeof onClose === 'function') {
          e.preventDefault();
          e.stopImmediatePropagation();
          onClose();
        }
        return;
      }
      if (e.key !== 'Tab') return;
      const focusables = Array.from(dialog.querySelectorAll(FOCUSABLE_SELECTOR)).filter(
        (n) => n.offsetParent !== null
      );
      if (focusables.length === 0) {
        e.preventDefault();
        dialog.focus({ preventScroll: true });
        return;
      }
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (!dialog.contains(document.activeElement)) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
      } else if (e.shiftKey && (document.activeElement === first || document.activeElement === dialog)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onDocKeyDown, true);

    const origRemove = backdrop.remove.bind(backdrop);
    backdrop.remove = () => {
      document.removeEventListener('keydown', onDocKeyDown, true);
      origRemove();
      if (previousFocus && previousFocus.isConnected && !document.querySelector('.rgi-modal-backdrop')) {
        try {
          previousFocus.focus({ preventScroll: true });
        } catch {
          // Ignore focus restore error
        }
      }
    };

    return { backdrop, dialog };
  }

  root.dom = Object.assign(root.dom || {}, {
    buildModalHeader,
    createModalDialog,
  });
})();
```

### File: src/shared/schema-trash.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { isPersistableConvKey, isSafeKey, createSafeMap } = root.dom;
  const { FOLDER_COLORS, sanitizeHexColor, sanitizeBadgeStyle, sanitizeIconValue } = root.icons;
  const { sanitizeTombstones, clampTimestamp } = root.schema;
  const sel = root.selectors;

  const MAX_TRASH_FOLDERS = 500;
  const MAX_TRASH_CONVS = 5000;

  function emptyTrashAccount() {
    return {
      folders: [],
      conversations: [],
      tombstones: {
        folders: createSafeMap(),
        conversations: createSafeMap(),
      },
    };
  }

  function sanitizeTrashAccount(raw, accKey = 'default') {
    const base = emptyTrashAccount();
    if (!raw || typeof raw !== 'object') return base;

    const seenFolders = new Set();
    if (Array.isArray(raw.folders)) {
      for (const f of raw.folders) {
        if (base.folders.length >= MAX_TRASH_FOLDERS) break;
        if (!f || typeof f !== 'object' || !f.id) continue;
        const cleanName = String(f.name || '').trim().slice(0, 60);
        if (!cleanName) continue;
        const id = String(f.id);
        if (!isSafeKey(id) || seenFolders.has(id)) continue;
        seenFolders.add(id);
        const trashedAt = clampTimestamp(f.trashedAt);
        base.folders.push({
          id,
          parentId: f.parentId && isSafeKey(String(f.parentId)) ? String(f.parentId) : null,
          name: cleanName,
          icon: typeof f.icon === 'string' ? sanitizeIconValue(f.icon) : '',
          badgeStyle: sanitizeBadgeStyle(f.badgeStyle, 'filled'),
          color: sanitizeHexColor(f.color, FOLDER_COLORS[0].hex),
          instructions: typeof f.instructions === 'string' ? f.instructions.slice(0, 4000) : '',
          collapsed: Boolean(f.collapsed),
          createdAt: clampTimestamp(f.createdAt, trashedAt),
          trashedAt,
          updatedAt: clampTimestamp(f.updatedAt, trashedAt),
        });
      }
    }

    const seenConvs = new Set();
    if (Array.isArray(raw.conversations)) {
      for (const c of raw.conversations) {
        if (base.conversations.length >= MAX_TRASH_CONVS) break;
        if (!c || typeof c !== 'object') continue;
        const key = isPersistableConvKey(c.key || c.id || c.rawId);
        if (!key || seenConvs.has(key)) continue;
        seenConvs.add(key);
        const rawId = String(c.rawId || key).replace(/^c_/, '');
        const trashedAt = clampTimestamp(c.trashedAt);
        base.conversations.push({
          key,
          id: String(c.id || `href:${rawId}`),
          rawId,
          title: String(c.title || 'Untitled conversation').trim().slice(0, 180) || 'Untitled conversation',
          url: sel.buildConversationUrl(rawId, accKey),
          originalFolderId:
            c.originalFolderId && isSafeKey(String(c.originalFolderId)) ? String(c.originalFolderId) : null,
          originalFolderName: c.originalFolderName ? String(c.originalFolderName).slice(0, 180) : null,
          trashedAt,
          updatedAt: clampTimestamp(c.updatedAt, trashedAt),
        });
      }
    }

    if (raw.tombstones && typeof raw.tombstones === 'object') {
      base.tombstones.folders = sanitizeTombstones(
        raw.tombstones.folders,
        (k) => (isSafeKey(k) ? k : '')
      );
      base.tombstones.conversations = sanitizeTombstones(
        raw.tombstones.conversations,
        isPersistableConvKey
      );
    }

    return base;
  }

  root.schema = Object.assign(root.schema || {}, {
    emptyTrashAccount,
    sanitizeTrashAccount,
  });
})();
```

### File: src/shared/schema.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { canonicalKey, isPersistableConvKey, isSafeKey, createSafeMap } = root.dom;
  const { FOLDER_COLORS, sanitizeHexColor, sanitizeBadgeStyle, sanitizeIconValue } = root.icons;
  const sel = root.selectors;

  const STORAGE_KEYS = Object.freeze({
    FOLDERS: 'regroupini_folders_v1',
    TRASH: 'regroupini_trash_v1',
    PENDING_CHAT: 'regroupini_pending_chat_v1',
    SYNC_LOCAL_META: 'regroupini_sync_meta_v1',
    GITHUB_LINKS: 'regroupini_github_links_v1',
    GITHUB_TOKEN: 'regroupini_github_token_v1',
    GIST_TOKEN: 'regroupini_gist_token_v1',
    GIST_META: 'regroupini_gist_meta_v1',
    PROMPTS: 'regroupini_prompts_v1',
    TAGS: 'regroupini_tags_v1',
    EXTRAS_TOMBSTONES: 'regroupini_extras_tombstones_v1',
    USAGE_LIMITS: 'regroupini_usage_limits_v1',
  });

  const MAX_DEPTH = 2;
  const TOMBSTONE_TTL_MS = 30 * 24 * 60 * 60 * 1000;
  const MAX_CLOCK_SKEW_MS = 5 * 60 * 1000;
  const MAX_ACCOUNTS = 20;
  const MAX_FOLDERS_PER_ACCOUNT = 500;
  const MAX_ITEMS_PER_ACCOUNT = 5000;

  function clampTimestamp(value, fallback = Date.now()) {
    const num = Number(value);
    if (!Number.isFinite(num) || num <= 0) return fallback;
    return Math.min(num, Date.now() + MAX_CLOCK_SKEW_MS);
  }

  function emptyFolderAccount() {
    return {
      sectionCollapsed: false,
      folders: [],
      items: createSafeMap(),
      tombstones: {
        folders: createSafeMap(),
        items: createSafeMap(),
      },
    };
  }

  function sanitizeTombstones(raw, keyValidator, ttlMs = TOMBSTONE_TTL_MS) {
    const out = createSafeMap();
    if (!raw || typeof raw !== 'object') return out;
    const now = Date.now();
    const cutoff = now - ttlMs;
    const maxTs = now + MAX_CLOCK_SKEW_MS;
    for (const [k, ts] of Object.entries(raw)) {
      const safe = keyValidator(k);
      const num = Number(ts);
      if (safe && Number.isFinite(num) && num > cutoff) {
        out[safe] = Math.min(num, maxTs);
      }
    }
    return out;
  }

  function enforceFolderHierarchy(folders) {
    const byId = new Map(folders.map((f) => [f.id, f]));
    for (const folder of folders) {
      if (folder.parentId && (!byId.has(folder.parentId) || folder.parentId === folder.id)) {
        folder.parentId = null;
      }
    }
    for (const folder of folders) {
      const seen = new Set([folder.id]);
      let depth = 0;
      let cur = folder.parentId;
      while (cur) {
        if (seen.has(cur) || depth >= MAX_DEPTH) {
          folder.parentId = null;
          break;
        }
        seen.add(cur);
        depth += 1;
        cur = byId.get(cur)?.parentId || null;
      }
    }
    return byId;
  }

  function sanitizeFolderAccount(raw, accKey = 'default') {
    const base = emptyFolderAccount();
    if (!raw || typeof raw !== 'object') return base;
    base.sectionCollapsed = Boolean(raw.sectionCollapsed);

    const seen = new Set();
    if (Array.isArray(raw.folders)) {
      let orderIdx = 0;
      for (const f of raw.folders) {
        if (base.folders.length >= MAX_FOLDERS_PER_ACCOUNT) break;
        if (!f || typeof f !== 'object' || !f.id) continue;
        const cleanName = String(f.name || '').trim().slice(0, 60);
        if (!cleanName) continue;
        const id = String(f.id);
        if (!isSafeKey(id) || seen.has(id)) continue;
        seen.add(id);
        const createdAt = clampTimestamp(f.createdAt);
        const rawOrder = Number(f.sortOrder);
        base.folders.push({
          id,
          parentId: f.parentId && isSafeKey(String(f.parentId)) ? String(f.parentId) : null,
          name: cleanName,
          icon: typeof f.icon === 'string' ? sanitizeIconValue(f.icon) : '',
          badgeStyle: sanitizeBadgeStyle(f.badgeStyle, 'filled'),
          color: sanitizeHexColor(f.color, FOLDER_COLORS[0].hex),
          instructions: typeof f.instructions === 'string' ? f.instructions.slice(0, 4000) : '',
          collapsed: Boolean(f.collapsed),
          sortOrder: Number.isFinite(rawOrder) ? rawOrder : orderIdx * 10,
          createdAt,
          updatedAt: clampTimestamp(f.updatedAt, createdAt),
        });
        orderIdx += 1;
      }
    }

    const byId = enforceFolderHierarchy(base.folders);

    if (raw.items && typeof raw.items === 'object') {
      let itemCount = 0;
      for (const [k, item] of Object.entries(raw.items)) {
        if (itemCount >= MAX_ITEMS_PER_ACCOUNT) break;
        if (!item || typeof item !== 'object' || !byId.has(item.folderId)) continue;
        const key = isPersistableConvKey(k);
        if (!key) continue;
        const rawId = String(item.rawId || key).replace(/^c_/, '');
        const addedAt = clampTimestamp(item.addedAt);
        base.items[key] = {
          key,
          id: String(item.id || `href:${rawId}`),
          rawId,
          folderId: String(item.folderId),
          title: String(item.title || 'Untitled conversation').trim().slice(0, 180) || 'Untitled conversation',
          url: sel.buildConversationUrl(rawId, accKey),
          addedAt,
          updatedAt: clampTimestamp(item.updatedAt, addedAt),
        };
        itemCount += 1;
      }
    }

    if (raw.tombstones && typeof raw.tombstones === 'object') {
      base.tombstones.folders = sanitizeTombstones(
        raw.tombstones.folders,
        (k) => (isSafeKey(k) ? k : '')
      );
      base.tombstones.items = sanitizeTombstones(raw.tombstones.items, isPersistableConvKey);
    }

    return base;
  }

  function sanitizeAccountsMap(rawAccounts, accountSanitizer) {
    const next = createSafeMap();
    if (!rawAccounts || typeof rawAccounts !== 'object') return next;
    let count = 0;
    for (const [rawKey, accState] of Object.entries(rawAccounts)) {
      if (count >= MAX_ACCOUNTS) break;
      const accKey = rawKey === 'u/0' ? 'default' : rawKey;
      if (!isSafeKey(accKey)) continue;
      const clean = accountSanitizer(accState, accKey);
      if (next[accKey]) {
        const cur = next[accKey];
        if (Array.isArray(cur.folders) && Array.isArray(clean.folders)) {
          const seen = new Set(cur.folders.map((f) => f.id));
          for (const f of clean.folders) if (!seen.has(f.id)) cur.folders.push(f);
        }
        if (cur.items && clean.items) Object.assign(cur.items, clean.items);
        if (Array.isArray(cur.conversations) && Array.isArray(clean.conversations)) {
          const seen = new Set(cur.conversations.map((c) => c.key));
          for (const c of clean.conversations) if (!seen.has(c.key)) cur.conversations.push(c);
        }
      } else {
        next[accKey] = clean;
        count += 1;
      }
    }
    return next;
  }

  root.schema = Object.assign(root.schema || {}, {
    STORAGE_KEYS,
    MAX_DEPTH,
    TOMBSTONE_TTL_MS,
    clampTimestamp,
    emptyFolderAccount,
    sanitizeTombstones,
    enforceFolderHierarchy,
    sanitizeFolderAccount,
    sanitizeAccountsMap,
  });
})();
```

### File: src/shared/settings.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});

  const TRASH_PURGE_POLICIES = Object.freeze({
    '30m': 30 * 60 * 1000,
    '1h': 60 * 60 * 1000,
    '1d': 24 * 60 * 60 * 1000,
    manual: null,
  });

  const FOLDER_SORT_MODES = Object.freeze(['manual', 'alpha-asc', 'alpha-desc']);
  const SIDEBAR_LAYOUTS = Object.freeze([
    'folders-trash-recent',
    'folders-recent-trash',
    'recent-folders-trash',
  ]);
  const READING_WIDTHS = Object.freeze(['standard', 'wide', 'full']);

  const DEFAULTS = Object.freeze({
    enableFolders: true,
    hideFolderedFromRecent: true,
    folderSortMode: 'manual',
    sidebarLayout: 'folders-trash-recent',
    enableTrash: true,
    trashAutoPurge: '1h',
    excludePinned: true,
    deleteDelayMs: 450,
    showSidebarTrigger: true,
    enableSync: true,
    enableGistSync: false,
    enableGithubAutoRefresh: false,
    showTokenCounter: true,
    showUsageLimits: true,
    readingWidth: 'standard',
    zenMode: false,
    debugLogs: false,
  });

  const STORAGE_KEY = 'regroupini_settings_v1';
  const SETTINGS_META_KEY = 'regroupini_settings_ts_v1';
  const LOCAL_ONLY_KEYS = new Set([
    'enableSync',
    'enableGistSync',
    'enableGithubAutoRefresh',
    'zenMode',
  ]);

  function getExtApi() {
    if (typeof browser !== 'undefined' && browser && browser.storage) {
      return browser;
    }
    if (typeof chrome !== 'undefined' && chrome && chrome.storage) {
      return chrome;
    }
    return null;
  }

  function sanitize(raw) {
    const src = raw && typeof raw === 'object' ? raw : {};
    const merged = {};
    for (const key of Object.keys(DEFAULTS)) {
      merged[key] = Object.prototype.hasOwnProperty.call(src, key) ? src[key] : DEFAULTS[key];
    }
    merged.enableFolders = Boolean(merged.enableFolders);
    merged.hideFolderedFromRecent = Boolean(merged.hideFolderedFromRecent);
    merged.folderSortMode = FOLDER_SORT_MODES.includes(merged.folderSortMode)
      ? merged.folderSortMode
      : DEFAULTS.folderSortMode;
    merged.sidebarLayout = SIDEBAR_LAYOUTS.includes(merged.sidebarLayout)
      ? merged.sidebarLayout
      : DEFAULTS.sidebarLayout;
    merged.enableTrash = Boolean(merged.enableTrash);
    merged.trashAutoPurge = Object.prototype.hasOwnProperty.call(
      TRASH_PURGE_POLICIES,
      merged.trashAutoPurge
    )
      ? merged.trashAutoPurge
      : DEFAULTS.trashAutoPurge;
    merged.excludePinned = Boolean(merged.excludePinned);
    merged.showSidebarTrigger = Boolean(merged.showSidebarTrigger);
    merged.enableSync = Boolean(merged.enableSync);
    merged.enableGistSync = Boolean(merged.enableGistSync);
    merged.enableGithubAutoRefresh = Boolean(merged.enableGithubAutoRefresh);
    merged.showTokenCounter = Boolean(merged.showTokenCounter);
    merged.showUsageLimits = Boolean(merged.showUsageLimits);
    merged.readingWidth = READING_WIDTHS.includes(merged.readingWidth)
      ? merged.readingWidth
      : DEFAULTS.readingWidth;
    merged.zenMode = Boolean(merged.zenMode);
    merged.debugLogs = Boolean(merged.debugLogs);
    const delay = Number(merged.deleteDelayMs);
    merged.deleteDelayMs = Number.isFinite(delay)
      ? Math.min(3000, Math.max(100, Math.round(delay)))
      : DEFAULTS.deleteDelayMs;
    return merged;
  }

  async function load() {
    const api = getExtApi();
    if (!api || !api.storage || !api.storage.local) {
      return { ...DEFAULTS };
    }
    try {
      const result = await api.storage.local.get(STORAGE_KEY);
      return sanitize(result ? result[STORAGE_KEY] : null);
    } catch {
      return { ...DEFAULTS };
    }
  }

  async function save(partial, options = {}) {
    const { fromSync = false } = options;
    const current = await load();
    const next = sanitize({ ...current, ...partial });
    const syncableChanged = Object.keys(DEFAULTS).some(
      (k) => !LOCAL_ONLY_KEYS.has(k) && current[k] !== next[k]
    );
    const api = getExtApi();
    if (api && api.storage && api.storage.local) {
      try {
        const payload = { [STORAGE_KEY]: next };
        if (!fromSync && syncableChanged) {
          payload[SETTINGS_META_KEY] = Date.now();
        }
        await api.storage.local.set(payload);
      } catch {
        // Ignore storage write errors in restricted contexts
      }
    }
    if (!fromSync && syncableChanged) {
      if (next.enableSync && root.syncEngine && typeof root.syncEngine.schedulePush === 'function') {
        root.syncEngine.schedulePush();
      } else if (next.enableGistSync && root.gistSyncEngine && typeof root.gistSyncEngine.schedulePush === 'function') {
        root.gistSyncEngine.schedulePush();
      }
    }
    return next;
  }

  function onChange(listener) {
    const api = getExtApi();
    if (!api || !api.storage || !api.storage.onChanged) {
      return () => {};
    }
    const handler = (changes, areaName) => {
      if (areaName !== 'local') return;
      if (!Object.prototype.hasOwnProperty.call(changes, STORAGE_KEY)) return;
      listener(sanitize(changes[STORAGE_KEY].newValue));
    };
    api.storage.onChanged.addListener(handler);
    return () => {
      try {
        api.storage.onChanged.removeListener(handler);
      } catch {
        // Ignore
      }
    };
  }

  root.extApi = getExtApi();
  root.settings = {
    DEFAULTS,
    TRASH_PURGE_POLICIES,
    FOLDER_SORT_MODES,
    SIDEBAR_LAYOUTS,
    STORAGE_KEY,
    SETTINGS_META_KEY,
    sanitize,
    load,
    save,
    onChange,
  };
})();
```

### File: src/sync/backup-ops.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { mergeFullSnapshots, buildBackupObject, parseBackupText } = root.sync;

  const syncBackupMethods = {
    async getLocalSummary() {
      const snap = await this.readLocalSnapshot();
      let folders = 0;
      let filedChats = 0;
      let trashFolders = 0;
      let trashChats = 0;

      for (const acc of Object.values(snap.foldersAccounts)) {
        folders += acc.folders.length;
        filedChats += Object.keys(acc.items).length;
      }
      for (const acc of Object.values(snap.trashAccounts)) {
        trashFolders += acc.folders.length;
        trashChats += acc.conversations.length;
      }

      return {
        accounts: new Set([
          ...Object.keys(snap.foldersAccounts),
          ...Object.keys(snap.trashAccounts),
        ]).size,
        folders,
        filedChats,
        trashFolders,
        trashChats,
      };
    },

    async exportBackup({ includeTrash = true } = {}) {
      const snap = await this.readLocalSnapshot();
      const version = this.api?.runtime?.getManifest?.()?.version || '1.5.0';
      if (root.sync?.writeLocalMeta) {
        await root.sync.writeLocalMeta(this.api, { lastBackupAt: Date.now() });
      }
      return buildBackupObject(snap, { includeTrash, extensionVersion: version });
    },

    parseBackupFile(rawText) {
      return parseBackupText(rawText);
    },

    async importBackup(parsedBackup, { mode = 'merge' } = {}) {
      if (!parsedBackup || !parsedBackup.ok || !parsedBackup.snapshot) {
        return { ok: false, error: 'Invalid backup payload.' };
      }

      const localSnap = await this.readLocalSnapshot();
      let nextSnap;
      if (mode === 'replace') {
        const now = Date.now();
        const incoming = parsedBackup.snapshot;
        // Record tombstones for replaced local entities so other devices don't resurrect them
        for (const [accKey, oldAcc] of Object.entries(localSnap.foldersAccounts || {})) {
          const targetAcc = incoming.foldersAccounts[accKey];
          if (!targetAcc) continue;
          const liveF = new Set(targetAcc.folders.map((f) => f.id));
          for (const f of oldAcc.folders || []) if (!liveF.has(f.id)) targetAcc.tombstones.folders[f.id] = now;
          for (const k of Object.keys(oldAcc.items || {})) if (!targetAcc.items[k]) targetAcc.tombstones.items[k] = now;
        }
        nextSnap = {
          settings: incoming.settings
            ? {
                ...incoming.settings,
                enableSync: localSnap.settings.enableSync,
                enableGistSync: localSnap.settings.enableGistSync,
                enableGithubAutoRefresh: localSnap.settings.enableGithubAutoRefresh,
                zenMode: localSnap.settings.zenMode,
              }
            : localSnap.settings,
          settingsTs: now,
          foldersAccounts: incoming.foldersAccounts,
          trashAccounts: incoming.trashAccounts,
          prompts: Array.isArray(incoming.prompts) ? incoming.prompts : localSnap.prompts,
          tags: incoming.tags || localSnap.tags,
          githubAccounts: incoming.githubAccounts || localSnap.githubAccounts,
          extrasTombstones: incoming.extrasTombstones || localSnap.extrasTombstones,
        };
      } else {
        nextSnap = mergeFullSnapshots(localSnap, parsedBackup.snapshot);
      }

      await this.writeLocalSnapshot(nextSnap);

      let syncRes = null;
      if (nextSnap.settings.enableSync && this.hasSyncApi()) {
        syncRes = await this.syncNow({ forcePush: true, pushOnly: mode === 'replace' });
      }
      if (nextSnap.settings.enableGistSync && root.gistSyncEngine?.syncNow) {
        await root.gistSyncEngine.syncNow({ forcePush: mode === 'replace' });
      }

      return {
        ok: true,
        mode,
        summary: await this.getLocalSummary(),
        sync: syncRes,
      };
    },
  };

  root.sync = Object.assign(root.sync || {}, { syncBackupMethods });
})();
```

### File: src/sync/backup.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { canonicalKey, isSafeKey, createSafeMap } = root.dom;
  const { sanitizeFolderAccount, sanitizeTrashAccount } = root.schema;
  const { utf8ByteLength, sanitizeGithubAccountsSlim, sanitizeExtrasTombstones } = root.sync;

  const BACKUP_FORMAT = 'groupir-backup';
  const ACCEPTED_BACKUP_FORMATS = new Set([BACKUP_FORMAT, 'regroupini-backup', 'grouphere-backup']);
  const BACKUP_SCHEMA_VERSION = 1;
  const MAX_BACKUP_BYTES = 5 * 1024 * 1024; // 5 MB safety cap

  function buildBackupObject(snap, { includeTrash = true, extensionVersion = '1.5.0' } = {}) {
    const foldersOut = {};
    for (const [accKey, acc] of Object.entries(snap.foldersAccounts || {})) {
      if (!isSafeKey(accKey)) continue;
      const clean = sanitizeFolderAccount(acc, accKey);
      foldersOut[accKey] = {
        folders: clean.folders.map(({ collapsed: _c, ...rest }) => rest),
        items: Object.values(clean.items),
      };
    }

    const trashOut = {};
    if (includeTrash) {
      for (const [accKey, acc] of Object.entries(snap.trashAccounts || {})) {
        if (!isSafeKey(accKey)) continue;
        const clean = sanitizeTrashAccount(acc, accKey);
        trashOut[accKey] = {
          folders: clean.folders,
          conversations: clean.conversations,
        };
      }
    }

    return {
      format: BACKUP_FORMAT,
      schemaVersion: BACKUP_SCHEMA_VERSION,
      extensionVersion,
      exportedAt: new Date().toISOString(),
      data: {
        settings: root.settings.sanitize(snap.settings),
        folders: { accounts: foldersOut },
        trash: { accounts: trashOut },
        prompts: Array.isArray(snap.prompts) ? snap.prompts : [],
        tags: snap.tags && typeof snap.tags === 'object' ? snap.tags : {},
        githubLinks: { accounts: sanitizeGithubAccountsSlim(snap.githubAccounts) },
      },
    };
  }

  function parseBackupText(rawText) {
    if (typeof rawText !== 'string' || rawText.length === 0) {
      return { ok: false, error: 'Backup file is empty.' };
    }
    if (utf8ByteLength(rawText) > MAX_BACKUP_BYTES) {
      return { ok: false, error: 'Backup file exceeds the 5 MB safety limit.' };
    }

    let parsed;
    try {
      parsed = JSON.parse(rawText);
    } catch {
      return { ok: false, error: 'Invalid JSON file.' };
    }

    if (!parsed || typeof parsed !== 'object' || !ACCEPTED_BACKUP_FORMATS.has(parsed.format)) {
      return { ok: false, error: 'Not a valid Groupir backup file.' };
    }
    if (parsed.schemaVersion !== BACKUP_SCHEMA_VERSION) {
      return { ok: false, error: `Unsupported backup schema version (${parsed.schemaVersion}).` };
    }

    const data = parsed.data && typeof parsed.data === 'object' ? parsed.data : {};
    const foldersAccounts = createSafeMap();
    const trashAccounts = createSafeMap();

    let folderCount = 0;
    let filedChatCount = 0;
    let trashFolderCount = 0;
    let trashChatCount = 0;

    const rawFAcc = data.folders?.accounts && typeof data.folders.accounts === 'object' ? data.folders.accounts : {};
    for (const [rawKey, acc] of Object.entries(rawFAcc)) {
      const accKey = rawKey === 'u/0' ? 'default' : rawKey;
      if (!isSafeKey(accKey) || !acc || typeof acc !== 'object') continue;
      let itemsMap = acc.items;
      if (Array.isArray(acc.items)) {
        itemsMap = createSafeMap();
        for (const item of acc.items) {
          if (!item || typeof item !== 'object') continue;
          const k = canonicalKey(item.key || item.id || item.rawId);
          if (k) itemsMap[k] = item;
        }
      }
      const clean = sanitizeFolderAccount({ ...acc, items: itemsMap }, accKey);
      foldersAccounts[accKey] = clean;
      folderCount += clean.folders.length;
      filedChatCount += Object.keys(clean.items).length;
    }

    const rawTAcc = data.trash?.accounts && typeof data.trash.accounts === 'object' ? data.trash.accounts : {};
    for (const [rawKey, acc] of Object.entries(rawTAcc)) {
      const accKey = rawKey === 'u/0' ? 'default' : rawKey;
      if (!isSafeKey(accKey) || !acc || typeof acc !== 'object') continue;
      const clean = sanitizeTrashAccount(acc, accKey);
      trashAccounts[accKey] = clean;
      trashFolderCount += clean.folders.length;
      trashChatCount += clean.conversations.length;
    }

    const exportedMs = typeof parsed.exportedAt === 'string' ? Date.parse(parsed.exportedAt) : NaN;
    const prompts = Array.isArray(data.prompts) ? data.prompts : null;
    const tags = data.tags && typeof data.tags === 'object' ? data.tags : createSafeMap();
    const githubAccounts = sanitizeGithubAccountsSlim(data.githubLinks?.accounts);

    return {
      ok: true,
      exportedAt: typeof parsed.exportedAt === 'string' ? parsed.exportedAt : null,
      extensionVersion: typeof parsed.extensionVersion === 'string' ? parsed.extensionVersion : null,
      counts: {
        accounts: new Set([...Object.keys(foldersAccounts), ...Object.keys(trashAccounts)]).size,
        folders: folderCount,
        filedChats: filedChatCount,
        trashFolders: trashFolderCount,
        trashChats: trashChatCount,
      },
      snapshot: {
        settings: data.settings ? root.settings.sanitize(data.settings) : null,
        settingsTs: Number.isFinite(exportedMs) ? exportedMs : 0,
        foldersAccounts,
        trashAccounts,
        prompts,
        tags,
        githubAccounts,
        extrasTombstones: sanitizeExtrasTombstones(null),
      },
    };
  }

  root.sync = Object.assign(root.sync || {}, {
    buildBackupObject,
    parseBackupText,
  });
})();
```

### File: src/sync/codec.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { TOMBSTONE_TTL_MS } = root.schema;
  const {
    SYNC_SCHEMA_VERSION,
    utf8ByteLength,
    fnv1aHex,
    gzipToBase64,
    gunzipFromBase64,
    buildCompactPayload,
    unpackCompactPayload,
  } = root.sync;

  const SYNC_QUOTA_BYTES = 102400; // Firefox/Chrome Sync: 100 KiB total
  const SYNC_SAFE_BUDGET_BYTES = 98000;
  const SYNC_ITEM_SAFE_BYTES = 7800; // Strictly below 8,192 B QUOTA_BYTES_PER_ITEM
  const SYNC_META_KEY = 'rgi_sync_meta';
  const SYNC_CHUNK_PREFIX = 'rgi_sync_c';

  function splitByItemByteBudget(str, maxItemBytes = SYNC_ITEM_SAFE_BYTES) {
    if (!str) return [''];
    const chunks = [];
    let pos = 0;
    while (pos < str.length) {
      const keyOverhead = utf8ByteLength(`${SYNC_CHUNK_PREFIX}${chunks.length}`) + 2;
      const budget = Math.max(256, maxItemBytes - keyOverhead);
      let hi = Math.min(str.length, pos + budget);
      // Avoid splitting a UTF-16 surrogate pair
      if (hi < str.length && hi > pos) {
        const code = str.charCodeAt(hi - 1);
        if (code >= 0xd800 && code <= 0xdbff) hi -= 1;
      }
      let slice = str.slice(pos, hi);
      while (hi > pos + 1 && utf8ByteLength(JSON.stringify(slice)) > budget) {
        const ratio = budget / Math.max(budget + 1, utf8ByteLength(JSON.stringify(slice)));
        hi = Math.max(pos + 1, pos + Math.floor((hi - pos) * Math.min(0.95, ratio)));
        if (hi < str.length && hi > pos) {
          const code = str.charCodeAt(hi - 1);
          if (code >= 0xd800 && code <= 0xdbff) hi = Math.max(pos + 1, hi - 1);
        }
        slice = str.slice(pos, hi);
      }
      chunks.push(slice);
      pos = hi;
    }
    return chunks;
  }

  async function packForSyncStorage(snap, deviceId) {
    const attemptPack = async (opts) => {
      const plainJson = JSON.stringify(buildCompactPayload(snap, opts));
      const hash = fnv1aHex(plainJson);

      const gzB64 = await gzipToBase64(plainJson);
      const useGzip = Boolean(gzB64 && gzB64.length < plainJson.length);
      const wireStr = useGzip ? gzB64 : plainJson;

      const chunks = splitByItemByteBudget(wireStr);

      const meta = {
        v: SYNC_SCHEMA_VERSION,
        enc: useGzip ? 'gz' : 'raw',
        n: chunks.length,
        ts: Date.now(),
        dev: deviceId,
        hash,
      };

      const batch = {};
      batch[SYNC_META_KEY] = meta;
      let totalBytes = utf8ByteLength(SYNC_META_KEY) + utf8ByteLength(JSON.stringify(meta));

      for (let i = 0; i < chunks.length; i += 1) {
        const key = `${SYNC_CHUNK_PREFIX}${i}`;
        batch[key] = chunks[i];
        totalBytes += utf8ByteLength(key) + utf8ByteLength(JSON.stringify(chunks[i]));
      }

      return { batch, meta, totalBytes, compressed: useGzip, chunkCount: chunks.length, hash };
    };

    let packed = await attemptPack({ maxTitleLen: 96, tombstoneTtlMs: TOMBSTONE_TTL_MS });
    if (packed.totalBytes <= SYNC_SAFE_BUDGET_BYTES) return { ok: true, ...packed };

    packed = await attemptPack({ maxTitleLen: 40, tombstoneTtlMs: 7 * 24 * 60 * 60 * 1000 });
    if (packed.totalBytes <= SYNC_SAFE_BUDGET_BYTES) return { ok: true, ...packed };

    return { ok: false, error: 'quota_exceeded', totalBytes: packed.totalBytes, quotaBytes: SYNC_QUOTA_BYTES };
  }

  async function unpackFromSyncStorage(allSyncData) {
    if (!allSyncData || typeof allSyncData !== 'object') return { status: 'empty' };
    const meta = allSyncData[SYNC_META_KEY];
    if (!meta) return { status: 'empty' };
    if (typeof meta !== 'object') return { status: 'corrupt', reason: 'invalid_sync_meta' };
    if (meta.v !== SYNC_SCHEMA_VERSION) {
      return { status: 'unsupported', reason: `unsupported_schema_v${meta.v}` };
    }

    const count = Number(meta.n);
    if (!Number.isInteger(count) || count < 1 || count > 256) {
      return { status: 'corrupt', reason: 'invalid_chunk_count' };
    }

    const parts = [];
    for (let i = 0; i < count; i += 1) {
      const chunk = allSyncData[`${SYNC_CHUNK_PREFIX}${i}`];
      if (typeof chunk !== 'string') return { status: 'corrupt', reason: 'missing_sync_chunk' };
      parts.push(chunk);
    }

    try {
      const wireStr = parts.join('');
      const jsonStr = meta.enc === 'gz' ? await gunzipFromBase64(wireStr) : wireStr;
      const snapshot = unpackCompactPayload(JSON.parse(jsonStr));
      return snapshot ? { status: 'ok', meta, snapshot } : { status: 'corrupt', reason: 'invalid_sync_payload' };
    } catch {
      return { status: 'corrupt', reason: 'corrupt_sync_payload' };
    }
  }

  root.sync = Object.assign(root.sync || {}, {
    SYNC_QUOTA_BYTES,
    SYNC_ITEM_SAFE_BYTES,
    SYNC_META_KEY,
    SYNC_CHUNK_PREFIX,
    splitByItemByteBudget,
    packForSyncStorage,
    unpackFromSyncStorage,
  });
})();
```

### File: src/sync/compression.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});

  const textEncoder = new TextEncoder();
  const textDecoder = new TextDecoder();
  const MAX_DECOMPRESSED_BYTES = 2 * 1024 * 1024; // 2 MiB ceiling against gzip bombs

  function utf8ByteLength(str) {
    return textEncoder.encode(String(str)).length;
  }

  function fnv1aHex(str) {
    let h = 0x811c9dc5;
    for (let i = 0; i < str.length; i += 1) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 0x01000193);
    }
    return (h >>> 0).toString(16).padStart(8, '0');
  }

  function bytesToBase64(bytes) {
    let binary = '';
    const sliceSize = 8192;
    for (let i = 0; i < bytes.length; i += sliceSize) {
      const slice = bytes.subarray(i, i + sliceSize);
      binary += String.fromCharCode.apply(null, slice);
    }
    return btoa(binary);
  }

  function base64ToBytes(b64) {
    const binary = atob(b64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  }

  async function gzipToBase64(plainText) {
    if (typeof CompressionStream === 'undefined') return null;
    try {
      const stream = new Blob([textEncoder.encode(plainText)])
        .stream()
        .pipeThrough(new CompressionStream('gzip'));
      const buf = await new Response(stream).arrayBuffer();
      return bytesToBase64(new Uint8Array(buf));
    } catch {
      return null;
    }
  }

  async function gunzipFromBase64(b64) {
    if (typeof DecompressionStream === 'undefined') {
      throw new Error('DecompressionStream unavailable in this browser');
    }
    const bytes = base64ToBytes(b64);
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
    const reader = stream.getReader();
    const chunks = [];
    let total = 0;

    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (value && value.byteLength > 0) {
          total += value.byteLength;
          if (total > MAX_DECOMPRESSED_BYTES) {
            await reader.cancel();
            throw new Error('Decompressed sync payload exceeds safety limit');
          }
          chunks.push(value);
        }
      }
    } finally {
      reader.releaseLock();
    }

    const merged = new Uint8Array(total);
    let offset = 0;
    for (const chunk of chunks) {
      merged.set(chunk, offset);
      offset += chunk.byteLength;
    }
    return textDecoder.decode(merged);
  }

  root.sync = Object.assign(root.sync || {}, {
    utf8ByteLength,
    fnv1aHex,
    gzipToBase64,
    gunzipFromBase64,
  });
})();
```

### File: src/sync/engine.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { isSafeKey, log } = root.dom;
  const {
    SYNC_QUOTA_BYTES,
    SYNC_META_KEY,
    SYNC_CHUNK_PREFIX,
    fnv1aHex,
    buildCompactPayload,
    mergeFullSnapshots,
    packForSyncStorage,
    unpackFromSyncStorage,
    withSyncLock,
    readLocalMeta,
    writeLocalMeta,
    readLocalSnapshot,
    writeLocalSnapshot,
    measureRemoteSync,
    clearLocalExtensionData,
    clearRemoteSyncData,
    hasAnyUserData,
    syncBackupMethods,
  } = root.sync;

  const PUSH_DEBOUNCE_MS = 1200;

  function generateDeviceId() {
    return `dev_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
  }

  class SyncEngine {
    constructor() {
      this.initialized = false;
      this.deviceId = null;
      this.pushTimer = null;
      this.inflightSync = null;
      this.lastPushedHash = null;
    }

    get api() { return root.extApi; }
    hasSyncApi() { return Boolean(this.api?.storage?.sync); }
    readLocalSnapshot() { return readLocalSnapshot(this.api); }
    clearLocalData() { return clearLocalExtensionData(this.api); }

    async _ensureDeviceId() {
      if (this.deviceId) return this.deviceId;
      const meta = await readLocalMeta(this.api);
      if (meta.deviceId && isSafeKey(meta.deviceId)) {
        this.deviceId = meta.deviceId;
        return this.deviceId;
      }
      this.deviceId = generateDeviceId();
      await writeLocalMeta(this.api, { deviceId: this.deviceId });
      return this.deviceId;
    }

    writeLocalSnapshot(snap) {
      return writeLocalSnapshot(this.api, snap);
    }

    async init() {
      if (this.initialized) return;
      this.initialized = true;
      await this._ensureDeviceId();

      if (this.api?.storage?.onChanged) {
        this.api.storage.onChanged.addListener((changes, areaName) => {
          if (areaName !== 'sync') return;
          const touchedSync = Object.keys(changes).some(
            (k) => k === SYNC_META_KEY || k.startsWith(SYNC_CHUNK_PREFIX)
          );
          if (!touchedSync) return;

          const metaChange = changes[SYNC_META_KEY]?.newValue;
          if (
            metaChange &&
            metaChange.dev === this.deviceId &&
            metaChange.hash &&
            metaChange.hash === this.lastPushedHash
          ) {
            return;
          }
          this._schedulePull();
        });
      }

      const settings = await root.settings.load();
      if (settings.enableSync && this.hasSyncApi()) {
        this.syncNow().catch((err) => log('warn', 'Initial Firefox Sync failed:', err));
      }
    }

    _schedulePull() {
      if (this.pushTimer !== null) clearTimeout(this.pushTimer);
      this.pushTimer = setTimeout(() => {
        this.pushTimer = null;
        this.syncNow().catch((err) => log('warn', 'Incoming Firefox Sync merge failed:', err));
      }, 450);
    }

    schedulePush() {
      root.gistSyncEngine?.schedulePush?.();
      if (!this.hasSyncApi()) return;
      if (this.pushTimer !== null) clearTimeout(this.pushTimer);
      this.pushTimer = setTimeout(async () => {
        this.pushTimer = null;
        const settings = await root.settings.load();
        if (!settings.enableSync) return;
        this.syncNow().catch((err) => log('warn', 'Scheduled Firefox Sync push failed:', err));
      }, PUSH_DEBOUNCE_MS);
    }

    async syncNow(options = {}) {
      const { forcePush = false, pushOnly = false } = options;
      if (this.inflightSync) return this.inflightSync;

      const run = () =>
        withSyncLock(async () => {
          if (!this.hasSyncApi()) {
            return { ok: false, error: 'sync_unavailable', ...(await this.getSyncStatus()) };
          }

          const deviceId = await this._ensureDeviceId();
          const localSnap = await this.readLocalSnapshot();
          if (!localSnap.settings.enableSync && !forcePush && !pushOnly) {
            return { ok: false, error: 'sync_disabled', ...(await this.getSyncStatus()) };
          }

          try {
            const allSyncData = await this.api.storage.sync.get(null);
            const unpacked = pushOnly ? { status: 'empty' } : await unpackFromSyncStorage(allSyncData);

            if (!forcePush && (unpacked.status === 'unsupported' || unpacked.status === 'corrupt')) {
              await writeLocalMeta(this.api, { lastError: unpacked.reason });
              return { ok: false, error: unpacked.reason, ...(await this.getSyncStatus()) };
            }

            const remote = unpacked.status === 'ok' ? unpacked : null;
            let finalSnap = localSnap;
            let pulledChanges = false;

            if (remote && remote.snapshot) {
              const localHashBefore = fnv1aHex(JSON.stringify(buildCompactPayload(localSnap)));
              finalSnap = mergeFullSnapshots(localSnap, remote.snapshot);
              const mergedHash = fnv1aHex(JSON.stringify(buildCompactPayload(finalSnap)));
              pulledChanges = localHashBefore !== mergedHash;
              if (pulledChanges) await this.writeLocalSnapshot(finalSnap);
            }

            const packed = await packForSyncStorage(finalSnap, deviceId);
            if (!packed.ok) {
              await writeLocalMeta(this.api, {
                lastError: packed.error,
                bytesUsed: packed.totalBytes,
                quotaBytes: SYNC_QUOTA_BYTES,
              });
              return { ok: false, error: packed.error, ...(await this.getSyncStatus()) };
            }

            const remoteHash = remote?.meta?.hash || null;
            const skipEmptyInitialPush = !pushOnly && !forcePush && !remote && !hasAnyUserData(finalSnap);
            const needsPush = !skipEmptyInitialPush && (pushOnly || forcePush || remoteHash !== packed.hash);

            if (needsPush) {
              this.lastPushedHash = packed.hash;
              const staleKeys = Object.keys(allSyncData || {}).filter((k) => {
                if (!k.startsWith(SYNC_CHUNK_PREFIX)) return false;
                const idx = Number(k.slice(SYNC_CHUNK_PREFIX.length));
                return Number.isInteger(idx) && idx >= packed.chunkCount;
              });
              // Remove excess chunks BEFORE set() to avoid transient >100 KiB quota spikes
              if (staleKeys.length > 0) await this.api.storage.sync.remove(staleKeys);
              await this.api.storage.sync.set(packed.batch);
            }

            const direction =
              pulledChanges && needsPush ? 'merge' : pulledChanges ? 'pull' : needsPush ? 'push' : 'idle';

            await writeLocalMeta(this.api, {
              lastSyncAt: Date.now(),
              lastSyncDirection: direction,
              lastError: null,
              bytesUsed: packed.totalBytes,
              quotaBytes: SYNC_QUOTA_BYTES,
              compressed: packed.compressed,
              chunkCount: packed.chunkCount,
            });

            return { ok: true, direction, ...(await this.getSyncStatus()) };
          } catch (err) {
            const msg = err?.message || 'Browser Sync error';
            const errCode = /quota/i.test(msg) ? 'quota_exceeded' : msg;
            log('warn', 'Browser Sync failed:', err);
            await writeLocalMeta(this.api, { lastError: errCode });
            return { ok: false, error: errCode, ...(await this.getSyncStatus()) };
          }
        });

      this.inflightSync = run().finally(() => {
        this.inflightSync = null;
      });
      return this.inflightSync;
    }

    async getSyncStatus() {
      const settings = await root.settings.load();
      const meta = await readLocalMeta(this.api);
      const available = this.hasSyncApi();

      const measured = available
        ? await measureRemoteSync(this.api, Number(meta.bytesUsed) || 0, Number(meta.chunkCount) || 0)
        : { bytesUsed: Number(meta.bytesUsed) || 0, chunkCount: Number(meta.chunkCount) || 0, hasRemoteData: false };

      return {
        available,
        enabled: Boolean(settings.enableSync),
        hasRemoteData: measured.hasRemoteData,
        bytesUsed: measured.bytesUsed,
        quotaBytes: SYNC_QUOTA_BYTES,
        percentUsed: Math.min(100, Math.round((measured.bytesUsed / SYNC_QUOTA_BYTES) * 100)),
        compressed: Boolean(meta.compressed),
        chunkCount: measured.chunkCount,
        lastSyncAt: Number(meta.lastSyncAt) || null,
        lastBackupAt: Number(meta.lastBackupAt) || null,
        lastSyncDirection: meta.lastSyncDirection || null,
        lastError: meta.lastError || null,
      };
    }

    async clearSyncCloudData() {
      if (!this.hasSyncApi()) return;
      await clearRemoteSyncData(this.api);
      this.lastPushedHash = null;
      await writeLocalMeta(this.api, {
        lastSyncAt: null,
        lastSyncDirection: null,
        lastError: null,
        bytesUsed: 0,
        chunkCount: 0,
      });
    }
  }

  Object.assign(SyncEngine.prototype, syncBackupMethods);
  root.syncEngine = new SyncEngine();
})();
```

### File: src/sync/extras.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { isPersistableConvKey, isSafeKey, createSafeMap } = root.dom;
  const { STORAGE_KEYS, TOMBSTONE_TTL_MS, sanitizeTombstones, clampTimestamp } = root.schema;

  const PROMPTS_KEY = STORAGE_KEYS.PROMPTS;
  const TAGS_KEY = STORAGE_KEYS.TAGS;
  const EXTRAS_TOMBSTONES_KEY = STORAGE_KEYS.EXTRAS_TOMBSTONES;
  const GITHUB_URL_RE = /^https:\/\/github\.com\/([a-zA-Z0-9_.-]+)\/([a-zA-Z0-9_.-]+)(?:\/[^\s]*)?$/i;
  const BRANCH_RE = /^[a-zA-Z0-9_./-]{1,128}$/;

  function emptyExtrasTombstones() {
    return { prompts: createSafeMap(), tagTs: createSafeMap(), tagDel: createSafeMap(), ghFolders: createSafeMap(), ghChats: createSafeMap() };
  }

  function sanitizeExtrasTombstones(raw, ttlMs = TOMBSTONE_TTL_MS) {
    const out = emptyExtrasTombstones();
    if (!raw || typeof raw !== 'object') return out;
    const safeId = (k) => (isSafeKey(k) ? k.slice(0, 64) : '');
    const safeAcc = (k) => (isSafeKey(k) && k.length <= 160 ? k : '');
    out.prompts = sanitizeTombstones(raw.prompts, safeId, ttlMs);
    out.tagTs = sanitizeTombstones(raw.tagTs, isPersistableConvKey, ttlMs);
    out.tagDel = sanitizeTombstones(raw.tagDel, isPersistableConvKey, ttlMs);
    out.ghFolders = sanitizeTombstones(raw.ghFolders, safeAcc, ttlMs);
    out.ghChats = sanitizeTombstones(raw.ghChats, safeAcc, ttlMs);
    return out;
  }

  async function mutateExtraTombstones(api, mutator) {
    if (!api?.storage?.local) return;
    try {
      const res = await api.storage.local.get(EXTRAS_TOMBSTONES_KEY);
      const cur = sanitizeExtrasTombstones(res?.[EXTRAS_TOMBSTONES_KEY]);
      mutator(cur, Date.now());
      await api.storage.local.set({ [EXTRAS_TOMBSTONES_KEY]: cur });
    } catch { /* ignore */ }
  }

  function sanitizeTagListStrict(rawList) {
    if (!Array.isArray(rawList)) return [];
    const out = [], seen = new Set();
    for (const item of rawList) {
      if (out.length >= 8) break;
      const t = String(item || '').trim().replace(/^#+/, '').toLowerCase().replace(/[^a-z0-9_-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 24);
      if (t && !seen.has(t)) { seen.add(t); out.push(t); }
    }
    return out;
  }

  function sanitizeTagsMapStrict(rawMap) {
    const out = createSafeMap();
    if (!rawMap || typeof rawMap !== 'object' || Array.isArray(rawMap)) return out;
    let count = 0;
    for (const [k, v] of Object.entries(rawMap)) {
      if (count >= 1000) break;
      const key = isPersistableConvKey(k);
      if (!key) continue;
      const list = sanitizeTagListStrict(v);
      if (list.length > 0) { out[key] = list; count += 1; }
    }
    return out;
  }

  function sanitizePromptsStrict(rawList) {
    if (!Array.isArray(rawList)) return null;
    const out = [];
    const seen = new Set();
    for (const r of rawList) {
      if (out.length >= 100) break;
      const a = Array.isArray(r);
      const id = String(a ? r[0] : r?.id || '').trim().slice(0, 48);
      const title = String(a ? r[1] : r?.title || '').trim().slice(0, 80);
      const category = String(a ? r[2] : r?.category || 'General').trim().slice(0, 24) || 'General';
      const body = String(a ? r[3] : r?.body || '').trim().slice(0, 4000);
      const updatedAt = clampTimestamp(a ? r[4] : r?.updatedAt, 0);
      if (!id || !title || !body || seen.has(id)) continue;
      seen.add(id);
      out.push({ id, title, category, body, updatedAt });
    }
    return out;
  }

  function sanitizeLinkSlim(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const repoUrl = String(raw.repoUrl || '').trim().slice(0, 300);
    const match = repoUrl.match(GITHUB_URL_RE);
    if (!match || match[1] === '.' || match[1] === '..' || match[2] === '.' || match[2] === '..') return null;
    const rawBranch = String(raw.branch || '').trim().slice(0, 128);
    const branch = rawBranch && BRANCH_RE.test(rawBranch) && !rawBranch.split('/').some((s) => s === '.' || s === '..') ? rawBranch : '';
    return { repoUrl, branch, label: `${match[1]}/${match[2].replace(/\.git$/i, '')}`, lastSha: '', lastEtag: '', updatedAt: clampTimestamp(raw.updatedAt) };
  }

  function sanitizeGithubAccountsSlim(rawAccounts) {
    const out = createSafeMap();
    if (!rawAccounts || typeof rawAccounts !== 'object') return out;
    for (const [rawKey, acc] of Object.entries(rawAccounts)) {
      const accKey = rawKey === 'u/0' ? 'default' : rawKey;
      if (!isSafeKey(accKey) || !acc || typeof acc !== 'object') continue;
      const target = out[accKey] || { folders: createSafeMap(), chats: createSafeMap() };
      for (const [fid, val] of Object.entries(acc.folders || {})) {
        const clean = isSafeKey(fid) ? sanitizeLinkSlim(val) : null;
        if (clean) target.folders[fid] = clean;
      }
      for (const [ck, val] of Object.entries(acc.chats || {})) {
        const key = isPersistableConvKey(ck);
        const clean = key ? sanitizeLinkSlim(val) : null;
        if (clean) target.chats[key] = clean;
      }
      if (Object.keys(target.folders).length || Object.keys(target.chats).length) out[accKey] = target;
    }
    return out;
  }

  function packExtras(snap, ttlMs = TOMBSTONE_TTL_MS) {
    const out = {};
    const prompts = sanitizePromptsStrict(snap.prompts);
    if (prompts && prompts.length > 0) out.p = prompts.map((p) => [p.id, p.title, p.category, p.body, p.updatedAt || 0]);
    const tags = sanitizeTagsMapStrict(snap.tags);
    if (Object.keys(tags).length > 0) out.g = tags;
    const gh = sanitizeGithubAccountsSlim(snap.githubAccounts);
    if (Object.keys(gh).length > 0) {
      const compactGh = {};
      for (const [accKey, acc] of Object.entries(gh)) {
        const f = {}, c = {};
        for (const [k, v] of Object.entries(acc.folders)) f[k] = [v.repoUrl, v.branch, v.updatedAt];
        for (const [k, v] of Object.entries(acc.chats)) c[k] = [v.repoUrl, v.branch, v.updatedAt];
        compactGh[accKey] = { f, c };
      }
      out.gh = compactGh;
    }
    const et = sanitizeExtrasTombstones(snap.extrasTombstones, ttlMs);
    if (Object.keys(et.prompts).length) out.pt = et.prompts;
    if (Object.keys(et.tagTs).length) out.gts = et.tagTs;
    if (Object.keys(et.tagDel).length) out.gt = et.tagDel;
    if (Object.keys(et.ghFolders).length) out.ghft = et.ghFolders;
    if (Object.keys(et.ghChats).length) out.ghct = et.ghChats;
    return out;
  }

  function unpackExtras(payload) {
    const prompts = sanitizePromptsStrict(payload?.p);
    const tags = sanitizeTagsMapStrict(payload?.g);
    const githubAccounts = createSafeMap();
    if (payload?.gh && typeof payload.gh === 'object') {
      for (const [rawKey, acc] of Object.entries(payload.gh)) {
        const accKey = rawKey === 'u/0' ? 'default' : rawKey;
        if (!isSafeKey(accKey) || !acc || typeof acc !== 'object') continue;
        const target = githubAccounts[accKey] || { folders: createSafeMap(), chats: createSafeMap() };
        for (const [k, r] of Object.entries(acc.f || {})) {
          const clean = isSafeKey(k) && Array.isArray(r) ? sanitizeLinkSlim({ repoUrl: r[0], branch: r[1], updatedAt: r[2] }) : null;
          if (clean) target.folders[k] = clean;
        }
        for (const [k, r] of Object.entries(acc.c || {})) {
          const key = isPersistableConvKey(k);
          const clean = key && Array.isArray(r) ? sanitizeLinkSlim({ repoUrl: r[0], branch: r[1], updatedAt: r[2] }) : null;
          if (clean) target.chats[key] = clean;
        }
        if (Object.keys(target.folders).length || Object.keys(target.chats).length) githubAccounts[accKey] = target;
      }
    }
    const extrasTombstones = sanitizeExtrasTombstones({
      prompts: payload?.pt, tagTs: payload?.gts, tagDel: payload?.gt, ghFolders: payload?.ghft, ghChats: payload?.ghct,
    });
    return { prompts, tags, githubAccounts, extrasTombstones };
  }

  function mergeExtras(localSnap, remoteSnap) {
    const lt = sanitizeExtrasTombstones(localSnap.extrasTombstones);
    const rt = sanitizeExtrasTombstones(remoteSnap.extrasTombstones);
    const mergedT = emptyExtrasTombstones();

    const pMap = new Map();
    for (const p of sanitizePromptsStrict(localSnap.prompts) || []) pMap.set(p.id, p);
    for (const p of sanitizePromptsStrict(remoteSnap.prompts) || []) {
      const cur = pMap.get(p.id);
      if (!cur || (p.updatedAt || 0) > (cur.updatedAt || 0)) pMap.set(p.id, p);
    }
    const prompts = [];
    for (const id of new Set([...pMap.keys(), ...Object.keys(lt.prompts), ...Object.keys(rt.prompts)])) {
      const delTs = Math.max(lt.prompts[id] || 0, rt.prompts[id] || 0);
      const item = pMap.get(id);
      if (delTs > (item?.updatedAt || 0)) mergedT.prompts[id] = delTs;
      else if (item) prompts.push(item);
    }

    const lTags = sanitizeTagsMapStrict(localSnap.tags), rTags = sanitizeTagsMapStrict(remoteSnap.tags);
    const tags = createSafeMap();
    for (const key of new Set([...Object.keys(lTags), ...Object.keys(rTags), ...Object.keys(lt.tagDel), ...Object.keys(rt.tagDel)])) {
      const delTs = Math.max(lt.tagDel[key] || 0, rt.tagDel[key] || 0);
      const lTs = lt.tagTs[key] || 0, rTs = rt.tagTs[key] || 0, liveTs = Math.max(lTs, rTs);
      if (delTs > liveTs) { mergedT.tagDel[key] = delTs; continue; }
      const list = lTs !== rTs
        ? (rTs > lTs ? (rTags[key] || []) : (lTags[key] || []))
        : Array.from(new Set([...(lTags[key] || []), ...(rTags[key] || [])])).slice(0, 8);
      if (list.length > 0) { tags[key] = list; if (liveTs > 0) mergedT.tagTs[key] = liveTs; }
    }

    const localGh = sanitizeGithubAccountsSlim(localSnap.githubAccounts);
    const remoteGh = sanitizeGithubAccountsSlim(remoteSnap.githubAccounts);
    const githubAccounts = createSafeMap();
    const ghAccs = new Set([...Object.keys(localGh), ...Object.keys(remoteGh)]);
    for (const tk of [...Object.keys(lt.ghFolders), ...Object.keys(rt.ghFolders), ...Object.keys(lt.ghChats), ...Object.keys(rt.ghChats)]) {
      const idx = tk.indexOf(':');
      if (idx > 0) ghAccs.add(tk.slice(0, idx));
    }
    for (const accKey of ghAccs) {
      if (!isSafeKey(accKey)) continue;
      const la = localGh[accKey] || { folders: {}, chats: {} }, ra = remoteGh[accKey] || { folders: {}, chats: {} };
      const mergeMap = (lm, rm, tL, tR, tOut, keyFn) => {
        const out = createSafeMap();
        const keys = new Set([...Object.keys(lm || {}), ...Object.keys(rm || {})]);
        for (const tk of [...Object.keys(tL), ...Object.keys(tR)]) if (tk.startsWith(`${accKey}:`)) keys.add(tk.slice(accKey.length + 1));
        for (const k of keys) {
          const ck = keyFn(k);
          if (!ck) continue;
          const tk = `${accKey}:${ck}`, delTs = Math.max(tL[tk] || 0, tR[tk] || 0);
          const lv = lm?.[ck], rv = rm?.[ck];
          const win = lv && rv ? ((rv.updatedAt || 0) > (lv.updatedAt || 0) ? { ...lv, ...rv, lastSha: lv.lastSha || '', lastEtag: lv.lastEtag || '' } : { ...lv }) : (lv ? { ...lv } : rv ? { ...rv } : null);
          if (delTs > (win?.updatedAt || 0)) tOut[tk] = delTs;
          else if (win) out[ck] = win;
        }
        return out;
      };
      githubAccounts[accKey] = {
        folders: mergeMap(la.folders, ra.folders, lt.ghFolders, rt.ghFolders, mergedT.ghFolders, (k) => (isSafeKey(k) ? k : '')),
        chats: mergeMap(la.chats, ra.chats, lt.ghChats, rt.ghChats, mergedT.ghChats, isPersistableConvKey),
      };
    }

    return { prompts: prompts.slice(0, 100), tags, githubAccounts, extrasTombstones: mergedT };
  }

  function hasAnyUserData(snap) {
    for (const acc of Object.values(snap?.foldersAccounts || {})) if ((acc?.folders?.length || 0) > 0 || Object.keys(acc?.items || {}).length > 0) return true;
    for (const acc of Object.values(snap?.trashAccounts || {})) if ((acc?.folders?.length || 0) > 0 || (acc?.conversations?.length || 0) > 0) return true;
    if (Array.isArray(snap?.prompts) && snap.prompts.length > 0) return true;
    if (snap?.tags && Object.keys(snap.tags).length > 0) return true;
    for (const acc of Object.values(snap?.githubAccounts || {})) if (Object.keys(acc?.folders || {}).length > 0 || Object.keys(acc?.chats || {}).length > 0) return true;
    return false;
  }

  root.sync = Object.assign(root.sync || {}, {
    PROMPTS_KEY, TAGS_KEY, EXTRAS_TOMBSTONES_KEY,
    emptyExtrasTombstones, sanitizeExtrasTombstones, mutateExtraTombstones,
    hasAnyUserData, sanitizeGithubAccountsSlim, packExtras, unpackExtras, mergeExtras,
  });
})();
```

### File: src/sync/gist-engine.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { log } = root.dom;
  const { STORAGE_KEYS } = root.schema;
  const {
    utf8ByteLength,
    fnv1aHex,
    buildCompactPayload,
    unpackCompactPayload,
    mergeFullSnapshots,
    withSyncLock,
    readLocalSnapshot,
    writeLocalSnapshot,
    hasAnyUserData,
  } = root.sync;

  const GITHUB_ORIGIN = 'https://api.github.com/*';
  const PUSH_DEBOUNCE_MS = 2200;

  class GistSyncEngine {
    constructor() {
      this.initialized = false;
      this.pushTimer = null;
      this.inflight = null;
    }

    get api() {
      return root.extApi;
    }

    async _readMeta() {
      if (!this.api?.storage?.local) return {};
      try {
        const res = await this.api.storage.local.get(STORAGE_KEYS.GIST_META);
        return res?.[STORAGE_KEYS.GIST_META] && typeof res[STORAGE_KEYS.GIST_META] === 'object'
          ? res[STORAGE_KEYS.GIST_META]
          : {};
      } catch {
        return {};
      }
    }

    async _writeMeta(partial) {
      if (!this.api?.storage?.local) return;
      try {
        const prev = await this._readMeta();
        await this.api.storage.local.set({ [STORAGE_KEYS.GIST_META]: { ...prev, ...partial } });
      } catch {
        // Ignore meta write errors
      }
    }

    async init() {
      if (this.initialized) return;
      this.initialized = true;
      const settings = await root.settings.load();
      if (settings.enableGistSync) {
        this.syncNow().catch((err) => log('warn', 'Initial GitHub Gist Sync failed:', err));
      }
    }

    schedulePush() {
      if (!this.api?.runtime?.sendMessage) return;
      if (this.pushTimer !== null) clearTimeout(this.pushTimer);
      this.pushTimer = setTimeout(async () => {
        this.pushTimer = null;
        const settings = await root.settings.load();
        if (!settings.enableGistSync) return;
        this.syncNow().catch((err) => log('warn', 'Scheduled GitHub Gist Sync failed:', err));
      }, PUSH_DEBOUNCE_MS);
    }

    async syncNow({ forcePush = false } = {}) {
      if (this.inflight) return this.inflight;

      const run = async () => {
        if (!this.api?.runtime?.sendMessage) {
          return { ok: false, error: 'runtime_unavailable', ...(await this.getStatus()) };
        }

        const initialSettings = await root.settings.load();
        if (!initialSettings.enableGistSync && !forcePush) {
          return { ok: false, error: 'gist_sync_disabled', ...(await this.getStatus()) };
        }

        try {
          const pullRes = await this.api.runtime.sendMessage({ type: 'RGI_GIST_PULL' });
          if (!pullRes || !pullRes.ok) {
            const errCode = pullRes?.reason || 'pull_failed';
            await this._writeMeta({ lastError: errCode });
            return { ok: false, error: errCode, ...(await this.getStatus()) };
          }

          let remoteSnap = null;
          let remoteHash = null;
          if (pullRes.found && typeof pullRes.content === 'string') {
            let parsed = null;
            try {
              parsed = JSON.parse(pullRes.content);
            } catch {
              if (!forcePush) {
                await this._writeMeta({ lastError: 'corrupt_remote_payload' });
                return { ok: false, error: 'corrupt_remote_payload', ...(await this.getStatus()) };
              }
            }
            if (parsed !== null) {
              remoteSnap = unpackCompactPayload(parsed);
              if (!remoteSnap && !forcePush) {
                await this._writeMeta({ lastError: 'unsupported_schema_version' });
                return { ok: false, error: 'unsupported_schema_version', ...(await this.getStatus()) };
              }
              if (remoteSnap) {
                remoteHash = fnv1aHex(JSON.stringify(buildCompactPayload(remoteSnap)));
              }
            }
          }

          // Acquire cross-tab lock and re-read fresh local snapshot AFTER network RTT
          const { finalJson, finalHash, pulledChanges, hasData } = await withSyncLock(async () => {
            const freshLocal = await readLocalSnapshot(this.api);
            const localHashBefore = fnv1aHex(JSON.stringify(buildCompactPayload(freshLocal)));
            let finalSnap = freshLocal;
            let pulled = false;
            if (remoteSnap) {
              finalSnap = mergeFullSnapshots(freshLocal, remoteSnap);
              const mergedHash = fnv1aHex(JSON.stringify(buildCompactPayload(finalSnap)));
              pulled = mergedHash !== localHashBefore;
              if (pulled) await writeLocalSnapshot(this.api, finalSnap);
            }
            const json = JSON.stringify(buildCompactPayload(finalSnap));
            return {
              finalJson: json,
              finalHash: fnv1aHex(json),
              pulledChanges: pulled,
              hasData: hasAnyUserData(finalSnap),
            };
          });

          const skipEmptyInitial = !forcePush && !remoteSnap && !hasData;
          const needsPush = !skipEmptyInitial && (forcePush || finalHash !== remoteHash);

          let gistId = pullRes.gistId || '';
          if (needsPush) {
            const pushRes = await this.api.runtime.sendMessage({
              type: 'RGI_GIST_PUSH',
              content: finalJson,
            });
            if (!pushRes || !pushRes.ok) {
              const errCode = pushRes?.reason || 'push_failed';
              await this._writeMeta({ lastError: errCode });
              return { ok: false, error: errCode, ...(await this.getStatus()) };
            }
            gistId = pushRes.gistId || gistId;
          }

          const direction =
            pulledChanges && needsPush ? 'merge' : pulledChanges ? 'pull' : needsPush ? 'push' : 'idle';

          await this._writeMeta({
            gistId,
            lastSyncAt: Date.now(),
            lastSyncDirection: direction,
            lastError: null,
            bytesUsed: utf8ByteLength(finalJson),
          });

          return { ok: true, direction, ...(await this.getStatus()) };
        } catch (err) {
          const msg = String(err?.message || 'GitHub Gist Sync error');
          await this._writeMeta({ lastError: msg });
          return { ok: false, error: msg, ...(await this.getStatus()) };
        }
      };

      this.inflight = run().finally(() => {
        this.inflight = null;
      });
      return this.inflight;
    }

    async getStatus() {
      const settings = await root.settings.load();
      const meta = await this._readMeta();
      let hasToken = false;
      if (this.api?.runtime?.sendMessage) {
        try {
          const st = await this.api.runtime.sendMessage({ type: 'RGI_GIST_STATUS' });
          hasToken = Boolean(st?.ok && st.hasToken);
        } catch {
          hasToken = false;
        }
      }
      let hasPermission = false;
      if (this.api?.permissions?.contains) {
        try {
          hasPermission = await this.api.permissions.contains({ origins: [GITHUB_ORIGIN] });
        } catch {
          hasPermission = false;
        }
      }
      return {
        enabled: Boolean(settings.enableGistSync),
        hasPermission,
        hasToken,
        gistId: typeof meta.gistId === 'string' ? meta.gistId : '',
        lastSyncAt: Number(meta.lastSyncAt) || null,
        lastSyncDirection: meta.lastSyncDirection || null,
        lastError: meta.lastError || null,
        bytesUsed: Number(meta.bytesUsed) || 0,
      };
    }
  }

  root.gistSyncEngine = new GistSyncEngine();
})();
```

### File: src/sync/merge.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { canonicalKey, isSafeKey, createSafeMap } = root.dom;
  const {
    emptyFolderAccount, emptyTrashAccount, enforceFolderHierarchy,
    sanitizeFolderAccount, sanitizeTrashAccount,
  } = root.schema;
  const sel = root.selectors;

  function isGenericTitle(title) {
    const t = String(title || '').trim();
    return !t || t === 'Untitled conversation' || t === 'New conversation';
  }

  function pickTitleWinner(li, ri, tsField) {
    if (li && ri) {
      const rNewer = (ri.updatedAt || ri[tsField] || 0) > (li.updatedAt || li[tsField] || 0);
      const win = rNewer ? { ...ri } : { ...li };
      if (isGenericTitle(win.title)) {
        const fb = rNewer ? li.title : ri.title;
        if (!isGenericTitle(fb)) win.title = fb;
      }
      return win;
    }
    return li ? { ...li } : ri ? { ...ri } : null;
  }

  function mergeFolderAccounts(localAcc, remoteAcc, accKey) {
    const L = sanitizeFolderAccount(localAcc, accKey);
    const R = sanitizeFolderAccount(remoteAcc, accKey);
    const merged = emptyFolderAccount();
    merged.sectionCollapsed = L.sectionCollapsed;

    const lF = new Map(L.folders.map((f) => [f.id, f]));
    const rF = new Map(R.folders.map((f) => [f.id, f]));
    const allFIds = new Set([...lF.keys(), ...rF.keys(), ...Object.keys(L.tombstones.folders), ...Object.keys(R.tombstones.folders)]);

    for (const id of allFIds) {
      if (!isSafeKey(id)) continue;
      const lf = lF.get(id) || null, rf = rF.get(id) || null;
      const delTs = Math.max(L.tombstones.folders[id] || 0, R.tombstones.folders[id] || 0);
      let win = null;
      if (lf && rf) {
        win = (rf.updatedAt || rf.createdAt || 0) > (lf.updatedAt || lf.createdAt || 0) ? { ...rf } : { ...lf };
        win.collapsed = lf.collapsed;
      } else if (lf) win = { ...lf };
      else if (rf) win = { ...rf, collapsed: false };
      const liveTs = win ? win.updatedAt || win.createdAt || 0 : 0;
      if (delTs > liveTs) merged.tombstones.folders[id] = delTs;
      else if (win) merged.folders.push(win);
    }

    merged.folders.sort(
      (a, b) => (Number(a.sortOrder) || 0) - (Number(b.sortOrder) || 0) || (a.createdAt || 0) - (b.createdAt || 0) || a.id.localeCompare(b.id)
    );
    const surviving = enforceFolderHierarchy(merged.folders);

    const allKeys = new Set([...Object.keys(L.items), ...Object.keys(R.items), ...Object.keys(L.tombstones.items), ...Object.keys(R.tombstones.items)]);
    for (const key of allKeys) {
      if (!canonicalKey(key)) continue;
      const win = pickTitleWinner(L.items[key] || null, R.items[key] || null, 'addedAt');
      const delTs = Math.max(L.tombstones.items[key] || 0, R.tombstones.items[key] || 0);
      const liveTs = win ? win.updatedAt || win.addedAt || 0 : 0;
      if (delTs > liveTs) merged.tombstones.items[key] = delTs;
      else if (win && surviving.has(win.folderId)) {
        win.url = sel.buildConversationUrl(win.rawId, accKey);
        merged.items[key] = win;
      }
    }
    return merged;
  }

  function mergeTrashAccounts(localAcc, remoteAcc, accKey) {
    const L = sanitizeTrashAccount(localAcc, accKey);
    const R = sanitizeTrashAccount(remoteAcc, accKey);
    const merged = emptyTrashAccount();

    const lF = new Map(L.folders.map((f) => [f.id, f]));
    const rF = new Map(R.folders.map((f) => [f.id, f]));
    for (const id of new Set([...lF.keys(), ...rF.keys(), ...Object.keys(L.tombstones.folders), ...Object.keys(R.tombstones.folders)])) {
      if (!isSafeKey(id)) continue;
      const lf = lF.get(id) || null, rf = rF.get(id) || null;
      const delTs = Math.max(L.tombstones.folders[id] || 0, R.tombstones.folders[id] || 0);
      const win = lf && rf ? ((rf.updatedAt || rf.trashedAt || 0) > (lf.updatedAt || lf.trashedAt || 0) ? { ...rf } : { ...lf }) : (lf ? { ...lf } : rf ? { ...rf } : null);
      const liveTs = win ? win.updatedAt || win.trashedAt || 0 : 0;
      if (delTs > liveTs) merged.tombstones.folders[id] = delTs;
      else if (win) merged.folders.push(win);
    }
    merged.folders.sort((a, b) => (b.trashedAt || 0) - (a.trashedAt || 0));

    const lC = new Map(L.conversations.map((c) => [c.key, c]));
    const rC = new Map(R.conversations.map((c) => [c.key, c]));
    for (const key of new Set([...lC.keys(), ...rC.keys(), ...Object.keys(L.tombstones.conversations), ...Object.keys(R.tombstones.conversations)])) {
      if (!canonicalKey(key)) continue;
      const win = pickTitleWinner(lC.get(key) || null, rC.get(key) || null, 'trashedAt');
      const delTs = Math.max(L.tombstones.conversations[key] || 0, R.tombstones.conversations[key] || 0);
      const liveTs = win ? win.updatedAt || win.trashedAt || 0 : 0;
      if (delTs > liveTs) merged.tombstones.conversations[key] = delTs;
      else if (win) {
        win.url = sel.buildConversationUrl(win.rawId, accKey);
        merged.conversations.push(win);
      }
    }
    merged.conversations.sort((a, b) => (b.trashedAt || 0) - (a.trashedAt || 0));
    return merged;
  }

  function reconcileFoldersAndTrash(foldersAcc, trashAcc) {
    if (!foldersAcc || !trashAcc) return;
    const tFMap = new Map(trashAcc.folders.map((f) => [f.id, f]));
    const keptFolders = [];
    for (const f of foldersAcc.folders) {
      const tf = tFMap.get(f.id);
      if (!tf) { keptFolders.push(f); continue; }
      const fTs = f.updatedAt || f.createdAt || 0, tTs = tf.updatedAt || tf.trashedAt || 0;
      if (tTs > fTs) foldersAcc.tombstones.folders[f.id] = Math.max(foldersAcc.tombstones.folders[f.id] || 0, tTs);
      else {
        keptFolders.push(f);
        tFMap.delete(f.id);
        trashAcc.tombstones.folders[f.id] = Math.max(trashAcc.tombstones.folders[f.id] || 0, fTs);
      }
    }
    foldersAcc.folders = keptFolders;
    trashAcc.folders = Array.from(tFMap.values());

    const tCMap = new Map(trashAcc.conversations.map((c) => [c.key, c]));
    for (const key of Object.keys(foldersAcc.items)) {
      const tc = tCMap.get(key);
      if (!tc) continue;
      const fi = foldersAcc.items[key];
      const fTs = fi.updatedAt || fi.addedAt || 0, tTs = tc.updatedAt || tc.trashedAt || 0;
      if (tTs > fTs) {
        delete foldersAcc.items[key];
        foldersAcc.tombstones.items[key] = Math.max(foldersAcc.tombstones.items[key] || 0, tTs);
      } else {
        tCMap.delete(key);
        trashAcc.tombstones.conversations[key] = Math.max(trashAcc.tombstones.conversations[key] || 0, fTs);
      }
    }
    trashAcc.conversations = Array.from(tCMap.values());
  }

  function mergeFullSnapshots(localSnap, remoteSnap) {
    const localSettings = root.settings.sanitize(localSnap.settings);
    const remoteSettings = remoteSnap.settings ? root.settings.sanitize(remoteSnap.settings) : null;
    const localTs = Number(localSnap.settingsTs) || 0, remoteTs = Number(remoteSnap.settingsTs) || 0;

    let mergedSettings = { ...localSettings }, mergedSettingsTs = localTs;
    if (remoteSettings && remoteTs > localTs) {
      mergedSettings = {
        ...remoteSettings,
        enableSync: localSettings.enableSync,
        enableGistSync: localSettings.enableGistSync,
        enableGithubAutoRefresh: localSettings.enableGithubAutoRefresh,
        zenMode: localSettings.zenMode,
      };
      mergedSettingsTs = remoteTs;
    }

    const localFAcc = localSnap.foldersAccounts || createSafeMap(), remoteFAcc = remoteSnap.foldersAccounts || createSafeMap();
    const localTAcc = localSnap.trashAccounts || createSafeMap(), remoteTAcc = remoteSnap.trashAccounts || createSafeMap();
    const mergedFoldersAccounts = createSafeMap(), mergedTrashAccounts = createSafeMap();
    const allAccs = new Set([...Object.keys(localFAcc), ...Object.keys(remoteFAcc), ...Object.keys(localTAcc), ...Object.keys(remoteTAcc)]);
    for (const rawKey of allAccs) {
      const accKey = rawKey === 'u/0' ? 'default' : rawKey;
      if (!isSafeKey(accKey) || mergedFoldersAccounts[accKey]) continue;
      mergedFoldersAccounts[accKey] = mergeFolderAccounts(localFAcc[accKey], remoteFAcc[accKey], accKey);
      mergedTrashAccounts[accKey] = mergeTrashAccounts(localTAcc[accKey], remoteTAcc[accKey], accKey);
      reconcileFoldersAndTrash(mergedFoldersAccounts[accKey], mergedTrashAccounts[accKey]);
    }

    const extras = root.sync.mergeExtras ? root.sync.mergeExtras(localSnap, remoteSnap) : {};
    return { settings: mergedSettings, settingsTs: mergedSettingsTs, foldersAccounts: mergedFoldersAccounts, trashAccounts: mergedTrashAccounts, ...extras };
  }

  root.sync = Object.assign(root.sync || {}, { mergeFolderAccounts, mergeTrashAccounts, reconcileFoldersAndTrash, mergeFullSnapshots });
})();
```

### File: src/sync/pack.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { canonicalKey, isSafeKey, createSafeMap } = root.dom;
  const { FOLDER_COLORS } = root.icons;
  const {
    TOMBSTONE_TTL_MS,
    emptyFolderAccount,
    emptyTrashAccount,
    sanitizeTombstones,
    sanitizeFolderAccount,
    sanitizeTrashAccount,
  } = root.schema;
  const sel = root.selectors;

  const SYNC_SCHEMA_VERSION = 1;

  function filterActiveTimestamps(mapObj, cutoff) {
    const out = {};
    for (const k of Object.keys(mapObj || {}).sort()) {
      const ts = Number(mapObj[k]);
      if (Number.isFinite(ts) && ts > cutoff) out[k] = ts;
    }
    return out;
  }

  function buildCompactPayload(snap, options = {}) {
    const { maxTitleLen = 96, tombstoneTtlMs = TOMBSTONE_TTL_MS } = options;
    const cutoff = Date.now() - tombstoneTtlMs;

    const syncCfg = { ...root.settings.sanitize(snap.settings) };
    delete syncCfg.enableSync;
    delete syncCfg.enableGistSync;
    delete syncCfg.enableGithubAutoRefresh;
    delete syncCfg.zenMode;

    const accKeys = Array.from(
      new Set([
        ...Object.keys(snap.foldersAccounts || {}),
        ...Object.keys(snap.trashAccounts || {}),
      ])
    )
      .filter(isSafeKey)
      .sort();

    const accounts = {};
    for (const accKey of accKeys) {
      const fa = sanitizeFolderAccount(snap.foldersAccounts?.[accKey], accKey);
      const ta = sanitizeTrashAccount(snap.trashAccounts?.[accKey], accKey);

      const entry = {
        f: fa.folders
          .slice()
          .sort((a, b) => a.id.localeCompare(b.id))
          .map((f) => [
            f.id,
            f.parentId || '',
            f.name,
            f.icon || '',
            f.badgeStyle || 'filled',
            f.color,
            f.instructions || '',
            f.createdAt,
            f.updatedAt,
            Number.isFinite(Number(f.sortOrder)) ? Number(f.sortOrder) : 0,
          ]),
        i: Object.values(fa.items)
          .sort((a, b) => a.key.localeCompare(b.key))
          .map((it) => [it.key, it.folderId, (it.title || '').slice(0, maxTitleLen), it.addedAt, it.updatedAt]),
        ft: filterActiveTimestamps(fa.tombstones.folders, cutoff),
        it: filterActiveTimestamps(fa.tombstones.items, cutoff),
        tf: ta.folders
          .slice()
          .sort((a, b) => a.id.localeCompare(b.id))
          .map((f) => [
            f.id,
            f.parentId || '',
            f.name,
            f.icon || '',
            f.badgeStyle || 'filled',
            f.color,
            f.instructions || '',
            f.createdAt,
            f.trashedAt,
            f.updatedAt,
          ]),
        tc: ta.conversations
          .slice()
          .sort((a, b) => a.key.localeCompare(b.key))
          .map((c) => [
            c.key,
            (c.title || '').slice(0, maxTitleLen),
            c.originalFolderId || '',
            (c.originalFolderName || '').slice(0, 80),
            c.trashedAt,
            c.updatedAt,
          ]),
        tft: filterActiveTimestamps(ta.tombstones.folders, cutoff),
        tct: filterActiveTimestamps(ta.tombstones.conversations, cutoff),
      };

      const hasData =
        entry.f.length > 0 ||
        entry.i.length > 0 ||
        entry.tf.length > 0 ||
        entry.tc.length > 0 ||
        Object.keys(entry.ft).length > 0 ||
        Object.keys(entry.it).length > 0 ||
        Object.keys(entry.tft).length > 0 ||
        Object.keys(entry.tct).length > 0;

      if (hasData) accounts[accKey] = entry;
    }

    return {
      v: SYNC_SCHEMA_VERSION,
      cfg: syncCfg,
      cfgTs: Number(snap.settingsTs) || 0,
      acc: accounts,
      ...(root.sync.packExtras ? root.sync.packExtras(snap, tombstoneTtlMs) : {}),
    };
  }

  function unpackCompactPayload(payload) {
    if (!payload || typeof payload !== 'object' || payload.v !== SYNC_SCHEMA_VERSION) {
      return null;
    }

    const foldersAccounts = createSafeMap();
    const trashAccounts = createSafeMap();
    const rawAcc = payload.acc && typeof payload.acc === 'object' ? payload.acc : {};

    for (const [accKey, entry] of Object.entries(rawAcc)) {
      if (!isSafeKey(accKey) || !entry || typeof entry !== 'object') continue;

      const fa = emptyFolderAccount();
      if (Array.isArray(entry.f)) {
        for (let idx = 0; idx < entry.f.length; idx += 1) {
          const row = entry.f[idx];
          if (!Array.isArray(row) || row.length < 6) continue;
          const rawOrder = row.length >= 10 ? Number(row[9]) : NaN;
          fa.folders.push({
            id: String(row[0] || ''),
            parentId: row[1] ? String(row[1]) : null,
            name: String(row[2] || ''),
            icon: String(row[3] || ''),
            badgeStyle: String(row[4] || 'filled'),
            color: String(row[5] || FOLDER_COLORS[0].hex),
            instructions: String(row[6] || ''),
            collapsed: false,
            sortOrder: Number.isFinite(rawOrder) ? rawOrder : idx * 10,
            createdAt: Number(row[7]) || Date.now(),
            updatedAt: Number(row[8]) || Number(row[7]) || Date.now(),
          });
        }
      }
      if (Array.isArray(entry.i)) {
        for (const row of entry.i) {
          if (!Array.isArray(row) || row.length < 2) continue;
          const key = canonicalKey(row[0]);
          if (!key) continue;
          const rawId = key.replace(/^c_/, '');
          fa.items[key] = {
            key,
            id: `href:${rawId}`,
            rawId,
            folderId: String(row[1] || ''),
            title: String(row[2] || 'Untitled conversation'),
            url: sel.buildConversationUrl(rawId, accKey),
            addedAt: Number(row[3]) || Date.now(),
            updatedAt: Number(row[4]) || Number(row[3]) || Date.now(),
          };
        }
      }
      fa.tombstones.folders = sanitizeTombstones(entry.ft, (k) => (isSafeKey(k) ? k : ''));
      fa.tombstones.items = sanitizeTombstones(entry.it, canonicalKey);
      foldersAccounts[accKey] = sanitizeFolderAccount(fa, accKey);

      const ta = emptyTrashAccount();
      if (Array.isArray(entry.tf)) {
        for (const row of entry.tf) {
          if (!Array.isArray(row) || row.length < 6) continue;
          ta.folders.push({
            id: String(row[0] || ''),
            parentId: row[1] ? String(row[1]) : null,
            name: String(row[2] || ''),
            icon: String(row[3] || ''),
            badgeStyle: String(row[4] || 'filled'),
            color: String(row[5] || FOLDER_COLORS[0].hex),
            instructions: String(row[6] || ''),
            collapsed: false,
            createdAt: Number(row[7]) || Date.now(),
            trashedAt: Number(row[8]) || Date.now(),
            updatedAt: Number(row[9]) || Number(row[8]) || Date.now(),
          });
        }
      }
      if (Array.isArray(entry.tc)) {
        for (const row of entry.tc) {
          if (!Array.isArray(row) || row.length < 1) continue;
          const key = canonicalKey(row[0]);
          if (!key) continue;
          const rawId = key.replace(/^c_/, '');
          ta.conversations.push({
            key,
            id: `href:${rawId}`,
            rawId,
            title: String(row[1] || 'Untitled conversation'),
            url: sel.buildConversationUrl(rawId, accKey),
            originalFolderId: row[2] ? String(row[2]) : null,
            originalFolderName: row[3] ? String(row[3]) : null,
            trashedAt: Number(row[4]) || Date.now(),
            updatedAt: Number(row[5]) || Number(row[4]) || Date.now(),
          });
        }
      }
      ta.tombstones.folders = sanitizeTombstones(entry.tft, (k) => (isSafeKey(k) ? k : ''));
      ta.tombstones.conversations = sanitizeTombstones(entry.tct, canonicalKey);
      trashAccounts[accKey] = sanitizeTrashAccount(ta, accKey);
    }

    const extras = root.sync.unpackExtras ? root.sync.unpackExtras(payload) : {};
    return {
      settings: payload.cfg && typeof payload.cfg === 'object' ? root.settings.sanitize(payload.cfg) : null,
      settingsTs: Number(payload.cfgTs) || 0,
      foldersAccounts,
      trashAccounts,
      ...extras,
    };
  }

  root.sync = Object.assign(root.sync || {}, {
    SYNC_SCHEMA_VERSION,
    buildCompactPayload,
    unpackCompactPayload,
  });
})();
```

### File: src/sync/storage-io.js
```js
(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { createSafeMap } = root.dom;
  const {
    STORAGE_KEYS,
    sanitizeFolderAccount,
    sanitizeTrashAccount,
    sanitizeAccountsMap,
  } = root.schema;
  const {
    SYNC_META_KEY,
    SYNC_CHUNK_PREFIX,
    PROMPTS_KEY,
    TAGS_KEY,
    EXTRAS_TOMBSTONES_KEY,
    sanitizeExtrasTombstones,
    utf8ByteLength,
  } = root.sync;

  let lockChain = Promise.resolve();

  function withSyncLock(fn) {
    if (typeof navigator !== 'undefined' && navigator.locks && typeof navigator.locks.request === 'function') {
      return navigator.locks.request('groupir-sync', fn);
    }
    const next = lockChain.then(fn, fn);
    lockChain = next.catch(() => {});
    return next;
  }

  async function readLocalMeta(api) {
    if (!api?.storage?.local) return {};
    try {
      const res = await api.storage.local.get(STORAGE_KEYS.SYNC_LOCAL_META);
      const raw = res ? res[STORAGE_KEYS.SYNC_LOCAL_META] : null;
      return raw && typeof raw === 'object' ? raw : {};
    } catch {
      return {};
    }
  }

  async function writeLocalMeta(api, partial) {
    if (!api?.storage?.local) return;
    try {
      const prev = await readLocalMeta(api);
      await api.storage.local.set({ [STORAGE_KEYS.SYNC_LOCAL_META]: { ...prev, ...partial } });
    } catch {
      // Ignore meta write failures
    }
  }

  async function readLocalSnapshot(api) {
    const settings = await root.settings.load();
    if (!api?.storage?.local) {
      return {
        settings,
        settingsTs: 0,
        foldersAccounts: createSafeMap(),
        trashAccounts: createSafeMap(),
        extrasTombstones: sanitizeExtrasTombstones(null),
      };
    }

    const res = await api.storage.local.get([
      STORAGE_KEYS.FOLDERS,
      STORAGE_KEYS.TRASH,
      STORAGE_KEYS.GITHUB_LINKS,
      PROMPTS_KEY,
      TAGS_KEY,
      EXTRAS_TOMBSTONES_KEY,
      root.settings.SETTINGS_META_KEY,
    ]);

    return {
      settings,
      settingsTs: Number(res?.[root.settings.SETTINGS_META_KEY]) || 0,
      foldersAccounts: sanitizeAccountsMap(res?.[STORAGE_KEYS.FOLDERS]?.accounts, sanitizeFolderAccount),
      trashAccounts: sanitizeAccountsMap(res?.[STORAGE_KEYS.TRASH]?.accounts, sanitizeTrashAccount),
      prompts: Array.isArray(res?.[PROMPTS_KEY]) ? res[PROMPTS_KEY] : null,
      tags: res?.[TAGS_KEY] && typeof res[TAGS_KEY] === 'object' ? res[TAGS_KEY] : createSafeMap(),
      githubAccounts:
        res?.[STORAGE_KEYS.GITHUB_LINKS]?.accounts && typeof res[STORAGE_KEYS.GITHUB_LINKS].accounts === 'object'
          ? res[STORAGE_KEYS.GITHUB_LINKS].accounts
          : createSafeMap(),
      extrasTombstones: sanitizeExtrasTombstones(res?.[EXTRAS_TOMBSTONES_KEY]),
    };
  }

  async function writeLocalSnapshot(api, snap) {
    if (!api?.storage?.local) return;
    const payload = {
      [root.settings.STORAGE_KEY]: root.settings.sanitize(snap.settings),
      [root.settings.SETTINGS_META_KEY]: Number(snap.settingsTs) || Date.now(),
      [STORAGE_KEYS.FOLDERS]: { accounts: snap.foldersAccounts || createSafeMap() },
      [STORAGE_KEYS.TRASH]: { accounts: snap.trashAccounts || createSafeMap() },
    };
    if (Array.isArray(snap.prompts)) {
      payload[PROMPTS_KEY] = snap.prompts;
    }
    if (snap.tags && typeof snap.tags === 'object') {
      payload[TAGS_KEY] = snap.tags;
    }
    if (snap.githubAccounts && typeof snap.githubAccounts === 'object') {
      payload[STORAGE_KEYS.GITHUB_LINKS] = { accounts: snap.githubAccounts };
    }
    if (snap.extrasTombstones && typeof snap.extrasTombstones === 'object') {
      payload[EXTRAS_TOMBSTONES_KEY] = sanitizeExtrasTombstones(snap.extrasTombstones);
    }
    await api.storage.local.set(payload);
  }

  async function measureRemoteSync(api, fallbackBytes, fallbackChunks) {
    let bytesUsed = fallbackBytes;
    let chunkCount = fallbackChunks;
    let hasRemoteData = false;

    try {
      const allSync = await api.storage.sync.get(null);
      if (allSync && typeof allSync === 'object') {
        let exactBytes = 0;
        for (const [k, v] of Object.entries(allSync)) {
          if (k === SYNC_META_KEY || k.startsWith(SYNC_CHUNK_PREFIX)) {
            exactBytes += utf8ByteLength(k) + utf8ByteLength(JSON.stringify(v));
          }
        }
        if (allSync[SYNC_META_KEY]) {
          hasRemoteData = true;
          bytesUsed = exactBytes;
          chunkCount = Number(allSync[SYNC_META_KEY].n) || 0;
        }
      }
    } catch {
      // Keep cached meta values
    }

    return { bytesUsed, chunkCount, hasRemoteData };
  }

  async function clearLocalExtensionData(api) {
    if (!api?.storage?.local) return;
    await api.storage.local.remove([
      STORAGE_KEYS.FOLDERS,
      STORAGE_KEYS.TRASH,
      STORAGE_KEYS.PENDING_CHAT,
      STORAGE_KEYS.PROMPTS,
      STORAGE_KEYS.TAGS,
      STORAGE_KEYS.EXTRAS_TOMBSTONES,
      STORAGE_KEYS.GITHUB_LINKS,
      STORAGE_KEYS.GITHUB_TOKEN,
      STORAGE_KEYS.GIST_TOKEN,
      STORAGE_KEYS.GIST_META,
      STORAGE_KEYS.USAGE_LIMITS,
      STORAGE_KEYS.SYNC_LOCAL_META,
      root.settings.SETTINGS_META_KEY,
    ]);
    await root.settings.save({ enableSync: false, enableGistSync: false }, { fromSync: true });
  }

  async function clearRemoteSyncData(api) {
    const allSync = await api.storage.sync.get(null);
    const ownedKeys = Object.keys(allSync || {}).filter(
      (k) => k === SYNC_META_KEY || k.startsWith(SYNC_CHUNK_PREFIX)
    );
    if (ownedKeys.length > 0) await api.storage.sync.remove(ownedKeys);
  }

  root.sync = Object.assign(root.sync || {}, {
    withSyncLock,
    readLocalMeta,
    writeLocalMeta,
    readLocalSnapshot,
    writeLocalSnapshot,
    measureRemoteSync,
    clearLocalExtensionData,
    clearRemoteSyncData,
  });
})();
```

### File: tests/run_tests.py
```python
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
```

### File: tests/unit.test.mjs
`````js
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function createStorageArea(initial = {}) {
  const store = { ...initial };
  return {
    _data: store,
    async get(keys) {
      if (keys == null) return { ...store };
      if (typeof keys === 'string') return { [keys]: store[keys] };
      if (Array.isArray(keys)) {
        const out = {};
        for (const k of keys) out[k] = store[k];
        return out;
      }
      const out = {};
      for (const [k, defVal] of Object.entries(keys)) out[k] = k in store ? store[k] : defVal;
      return out;
    },
    async set(obj) {
      Object.assign(store, obj);
    },
    async remove(keys) {
      const list = Array.isArray(keys) ? keys : [keys];
      for (const k of list) delete store[k];
    },
  };
}

function loadGroupirContext(files, { url = 'https://gemini.google.com/app', localData = {}, syncData = {} } = {}) {
  const local = createStorageArea(localData);
  const sync = createStorageArea(syncData);
  const listeners = [];
  const chromeMock = {
    runtime: { id: 'groupir-test-id', getURL: (p) => `chrome-extension://groupir-test-id/${p}` },
    storage: {
      local,
      sync,
      onChanged: {
        addListener: (fn) => listeners.push(fn),
        removeListener: (fn) => {
          const i = listeners.indexOf(fn);
          if (i >= 0) listeners.splice(i, 1);
        },
      },
    },
  };

  const sandbox = {
    console,
    URL,
    TextEncoder,
    TextDecoder,
    CompressionStream,
    DecompressionStream,
    Blob,
    Response,
    Uint8Array,
    atob,
    btoa,
    setTimeout,
    clearTimeout,
    setInterval,
    clearInterval,
    navigator: { userAgent: 'Mozilla/5.0 Chrome/130.0' },
    window: { location: { href: url } },
    document: {
      readyState: 'complete',
      activeElement: null,
      documentElement: { classList: { contains: () => false }, lang: 'en' },
      querySelectorAll: () => [],
      querySelector: () => null,
      addEventListener: () => {},
    },
    Node: { ELEMENT_NODE: 1, TEXT_NODE: 3 },
    Element: class MockElement {},
    chrome: chromeMock,
  };
  sandbox.globalThis = sandbox;
  sandbox.self = sandbox;

  const ctx = vm.createContext(sandbox);
  for (const rel of files) {
    const code = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    vm.runInContext(code, ctx, { filename: rel });
  }
  return { root: ctx.Groupir, local, sync, ctx };
}

const CORE_SYNC_FILES = [
  'src/shared/settings.js',
  'src/shared/icons.js',
  'src/shared/dom.js',
  'src/gemini/routes.js',
  'src/shared/schema.js',
  'src/shared/schema-trash.js',
  'src/sync/compression.js',
  'src/sync/extras.js',
  'src/sync/merge.js',
  'src/sync/pack.js',
  'src/sync/codec.js',
  'src/sync/backup.js',
  'src/sync/storage-io.js',
];

test('settings.sanitize enforces strict allowlist and clamps deleteDelayMs', () => {
  const { root } = loadGroupirContext(['src/shared/settings.js']);
  const clean = root.settings.sanitize({
    enableFolders: false,
    deleteDelayMs: 99999,
    readingWidth: 'wide',
    injectedEvilKey: 'should-be-dropped',
    __proto__: { polluted: true },
  });
  assert.equal(clean.enableFolders, false);
  assert.equal(clean.deleteDelayMs, 3000);
  assert.equal(clean.readingWidth, 'wide');
  assert.equal('injectedEvilKey' in clean, false);
  assert.equal(({}).polluted, undefined);
});

test('settings.save triggers Gist Sync independently and ignores local-only toggles for settingsTs', async () => {
  const { root, local } = loadGroupirContext(['src/shared/settings.js']);
  let gistPushes = 0;
  root.gistSyncEngine = { schedulePush: () => { gistPushes += 1; } };

  await root.settings.save({ enableSync: false, enableGistSync: true });
  assert.equal(local._data[root.settings.SETTINGS_META_KEY], undefined);
  assert.equal(gistPushes, 0);

  await root.settings.save({ zenMode: true });
  assert.equal(local._data[root.settings.SETTINGS_META_KEY], undefined);
  assert.equal(gistPushes, 0);

  await root.settings.save({ readingWidth: 'full' });
  assert.ok(local._data[root.settings.SETTINGS_META_KEY] > 0);
  assert.equal(gistPushes, 1);
});

test('routes normalize u/0 to default and recognize Gemini Gems chats', () => {
  const { root } = loadGroupirContext(['src/shared/dom.js', 'src/gemini/routes.js']);
  assert.equal(root.selectors.getAccountKey('https://gemini.google.com/app'), 'default');
  assert.equal(root.selectors.getAccountKey('https://gemini.google.com/u/0/app'), 'default');
  assert.equal(root.selectors.getAccountKey('https://gemini.google.com/u/2/app'), 'u/2');

  const appInfo = root.selectors.getCurrentConversationInfo('https://gemini.google.com/u/0/app/abc12345');
  assert.equal(appInfo.rawId, 'abc12345');

  const gemInfo = root.selectors.getCurrentConversationInfo('https://gemini.google.com/u/1/gem/myGem9/conv9876');
  assert.equal(gemInfo.rawId, 'conv9876');
  assert.equal(gemInfo.gemId, 'myGem9');
  assert.equal(gemInfo.url, '/u/1/gem/myGem9/conv9876');

  assert.equal(root.selectors.isGeminiAppPage('https://gemini.google.com/privacy'), false);
  assert.equal(root.selectors.isGeminiAppPage('https://gemini.google.com/usage'), true);
});

test('schema rejects whitespace folder names, synthetic dom:* keys, cycles, and clamps future timestamps', () => {
  const { root } = loadGroupirContext([
    'src/shared/icons.js',
    'src/shared/dom.js',
    'src/gemini/routes.js',
    'src/shared/schema.js',
  ]);
  const farFuture = Date.now() + 365 * 24 * 3600 * 1000;
  const clean = root.schema.sanitizeFolderAccount({
    folders: [
      { id: 'f_blank', name: '   ' },
      { id: 'f1', name: 'Work', parentId: 'f2', updatedAt: farFuture },
      { id: 'f2', name: 'Sub', parentId: 'f1', updatedAt: 1000 },
    ],
    items: {
      'dom:1': { id: 'dom:1', folderId: 'f1', title: 'Bad Synthetic' },
      abc1234: { id: 'href:abc1234', folderId: 'f1', title: 'Good Chat', updatedAt: farFuture },
    },
  });

  assert.equal(clean.folders.length, 2);
  assert.equal(clean.folders.some((f) => f.id === 'f_blank'), false);
  assert.ok(clean.folders[0].updatedAt <= Date.now() + 5 * 60 * 1000 + 1000);
  // Cycle broken
  const byId = new Map(clean.folders.map((f) => [f.id, f]));
  assert.ok(byId.get('f1').parentId === null || byId.get('f2').parentId === null);
  // Synthetic dom:* rejected
  assert.equal(clean.items['dom:1'], undefined);
  assert.equal(clean.items.abc1234.title, 'Good Chat');
});

test('merge reconciles Folders vs Trash split-brain and preserves device-local settings', () => {
  const { root } = loadGroupirContext(CORE_SYNC_FILES);
  const t1 = Date.now() - 60000;
  const t2 = Date.now() - 10000;

  const localSnap = {
    settings: { enableSync: true, enableGistSync: false, enableGithubAutoRefresh: true, zenMode: true, readingWidth: 'standard' },
    settingsTs: t1,
    foldersAccounts: {
      default: {
        folders: [{ id: 'f1', name: 'Dev', createdAt: t1, updatedAt: t1 }],
        items: { chatA: { key: 'chatA', id: 'href:chatA', rawId: 'chatA', folderId: 'f1', title: 'Moved Chat', addedAt: t1, updatedAt: t2 } },
        tombstones: { folders: {}, items: {} },
      },
    },
    trashAccounts: { default: { folders: [], conversations: [], tombstones: { folders: {}, conversations: {} } } },
  };
  const remoteSnap = {
    settings: { enableSync: false, enableGistSync: true, enableGithubAutoRefresh: false, zenMode: false, readingWidth: 'full' },
    settingsTs: t2,
    foldersAccounts: {
      default: {
        folders: [{ id: 'f1', name: 'Dev', createdAt: t1, updatedAt: t1 }],
        items: {},
        tombstones: { folders: {}, items: { chatA: t1 } },
      },
    },
    trashAccounts: {
      default: {
        folders: [],
        conversations: [{ key: 'chatA', id: 'href:chatA', rawId: 'chatA', title: 'Moved Chat', trashedAt: t1, updatedAt: t1 }],
        tombstones: { folders: {}, conversations: {} },
      },
    },
  };

  const merged = root.sync.mergeFullSnapshots(localSnap, remoteSnap);
  // Shared setting updated, device-local settings preserved
  assert.equal(merged.settings.readingWidth, 'full');
  assert.equal(merged.settings.enableGithubAutoRefresh, true);
  assert.equal(merged.settings.zenMode, true);
  assert.equal(merged.settings.enableSync, true);
  assert.equal(merged.settings.enableGistSync, false);

  // chatA was moved at t2 > trashedAt t1 -> survives in Folders and is evicted+tombstoned from Trash!
  assert.ok(merged.foldersAccounts.default.items.chatA);
  assert.equal(merged.trashAccounts.default.conversations.length, 0);
  assert.ok(merged.trashAccounts.default.tombstones.conversations.chatA >= t2);
});

test('mergeExtras honors tombstones for prompts/tags/github links and survives malformed tags', () => {
  const { root } = loadGroupirContext(CORE_SYNC_FILES);
  const now = Date.now();

  const unpackedMalformed = root.sync.unpackExtras({
    g: { chat1: { invalid: true }, chat2: 'not-an-array', chat3: ['Bug', '#Archi'] },
    p: [['p1', 'Title', 'Dev', 'Body', now]],
  });
  assert.deepEqual(Array.from(unpackedMalformed.tags.chat3), ['bug', 'archi']);
  assert.equal(unpackedMalformed.tags.chat1, undefined);

  const localSnap = {
    prompts: [],
    tags: {},
    githubAccounts: {},
    extrasTombstones: {
      prompts: { p_audit: now },
      tagDel: { chat3: now },
      tagTs: {},
      ghFolders: { 'default:f1': now },
      ghChats: {},
    },
  };
  const remoteSnap = {
    prompts: [{ id: 'p_audit', title: 'Starter', category: 'Review', body: 'Body', updatedAt: 1 }],
    tags: { chat3: ['bug'] },
    githubAccounts: {
      default: { folders: { f1: { repoUrl: 'https://github.com/org/repo', branch: 'main', updatedAt: now - 5000 } }, chats: {} },
    },
    extrasTombstones: { prompts: {}, tagDel: {}, tagTs: { chat3: now - 5000 }, ghFolders: {}, ghChats: {} },
  };

  const merged = root.sync.mergeExtras(localSnap, remoteSnap);
  assert.equal(merged.prompts.length, 0);
  assert.equal(merged.tags.chat3, undefined);
  assert.equal(merged.githubAccounts.default.folders.f1, undefined);
});

test('codec respects 8192 B per-item quota with CJK/emojis and flags unsupported/corrupt sync payloads', async () => {
  const { root } = loadGroupirContext(CORE_SYNC_FILES);
  const encoder = new TextEncoder();
  const nasty = ('🚀日本語"quoted"\\slash\\'.repeat(400));
  const chunks = root.sync.splitByItemByteBudget(nasty);
  assert.equal(chunks.join(''), nasty);
  for (let i = 0; i < chunks.length; i += 1) {
    const key = `${root.sync.SYNC_CHUNK_PREFIX}${i}`;
    const itemBytes = encoder.encode(key).length + encoder.encode(JSON.stringify(chunks[i])).length;
    assert.ok(itemBytes <= 8192, `chunk ${i} exceeded 8192 bytes: ${itemBytes}`);
  }

  const snap = {
    settings: root.settings.DEFAULTS,
    settingsTs: Date.now(),
    foldersAccounts: { default: { folders: [{ id: 'f1', name: '🚀 Test', createdAt: 10, updatedAt: 20 }], items: {}, tombstones: { folders: {}, items: {} } } },
    trashAccounts: {},
  };
  const packed = await root.sync.packForSyncStorage(snap, 'dev_1');
  assert.equal(packed.ok, true);
  const unpacked = await root.sync.unpackFromSyncStorage(packed.batch);
  assert.equal(unpacked.status, 'ok');
  assert.equal(unpacked.snapshot.foldersAccounts.default.folders[0].name, '🚀 Test');

  const future = await root.sync.unpackFromSyncStorage({ rgi_sync_meta: { v: 2, n: 1 } });
  assert.equal(future.status, 'unsupported');

  const corrupt = await root.sync.unpackFromSyncStorage({ rgi_sync_meta: { v: 1, enc: 'raw', n: 1 }, rgi_sync_c0: '{bad json' });
  assert.equal(corrupt.status, 'corrupt');
});

test('backup export/import includes prompts/tags/githubAccounts and preserves exportedAt settingsTs', () => {
  const { root } = loadGroupirContext(CORE_SYNC_FILES);
  const snap = {
    settings: { ...root.settings.DEFAULTS, readingWidth: 'wide' },
    foldersAccounts: {},
    trashAccounts: {},
    prompts: [{ id: 'p1', title: 'My Prompt', category: 'Dev', body: 'Hello', updatedAt: 100 }],
    tags: { chat1234: ['archi'] },
    githubAccounts: { default: { folders: {}, chats: { chat1234: { repoUrl: 'https://github.com/a/b', branch: 'main', updatedAt: 100 } } } },
  };
  const obj = root.sync.buildBackupObject(snap, { extensionVersion: '1.5.0' });
  obj.exportedAt = '2025-01-01T00:00:00.000Z';
  const parsed = root.sync.parseBackupText(JSON.stringify(obj));
  assert.equal(parsed.ok, true);
  assert.equal(parsed.snapshot.settingsTs, Date.parse('2025-01-01T00:00:00.000Z'));
  assert.equal(parsed.snapshot.prompts.length, 1);
  assert.deepEqual(Array.from(parsed.snapshot.tags.chat1234), ['archi']);
  assert.equal(parsed.snapshot.githubAccounts.default.chats.chat1234.repoUrl, 'https://github.com/a/b');
});

test('file-attach splitMarkdownIntoChunks splits single huge file under maxBytes', () => {
  const { root } = loadGroupirContext([
    'src/shared/dom.js',
    'src/shared/events.js',
    'src/gemini/routes.js',
    'src/gemini/github-selectors.js',
    'src/gemini/file-attach.js',
  ]);
  const hugeLine = 'const x = "' + 'a'.repeat(180) + '";\n';
  const singleFile = '# Big Diff\n' + hugeLine.repeat(1200); // > 220 KB, zero "### File:" headers
  const chunks = root.githubImport.splitMarkdownIntoChunks('DIFF.md', singleFile, 50 * 1024);
  assert.ok(chunks.length >= 4);
  for (const ch of chunks) {
    assert.ok(new TextEncoder().encode(ch.content).length <= 52 * 1024);
  }
});

test('usage-limits scraper parses EN/FR/DE/ES/JA and falls back to ARIA progressbars', () => {
  const { root } = loadGroupirContext([
    'src/shared/dom.js',
    'src/gemini/routes.js',
    'src/features/usage-limits/scraper.js',
  ]);

  const de = root.usageLimits.parseUsageText('Aktuelle Nutzung 42% zurückgesetzt in 2h\nWöchentliches Limit 18%');
  assert.equal(de.currentPct, 42);
  assert.equal(de.weeklyPct, 18);

  const es = root.usageLimits.parseUsageText('Uso actual 65% Se restablece pronto\nLímite semanal 25%');
  assert.equal(es.currentPct, 65);
  assert.equal(es.weeklyPct, 25);

  const ja = root.usageLimits.parseUsageText('現在の使用量 30%\n週間の上限 12%');
  assert.equal(ja.currentPct, 30);
  assert.equal(ja.weeklyPct, 12);

  const mockDoc = {
    body: { innerText: 'Unrecognized language text', childNodes: [] },
    querySelectorAll: () => [
      { getAttribute: (k) => (k === 'aria-valuenow' ? '73' : '100') },
      { getAttribute: (k) => (k === 'aria-valuenow' ? '29' : '100') },
    ],
  };
  const fromBars = root.usageLimits.scrapeUsageFromDoc(mockDoc);
  assert.equal(fromBars.currentPct, 73);
  assert.equal(fromBars.weeklyPct, 29);
});

test('palette search-index wires real folder/conversation APIs cleanly', () => {
  const { root } = loadGroupirContext([
    'src/shared/dom.js',
    'src/gemini/routes.js',
    'src/features/palette/search-index.js',
  ]);

  let editedFolder = null;
  let openedItem = null;
  const folderObj = { id: 'f1', name: 'Infra', collapsed: true };
  const filedItem = { key: 'chat1', id: 'href:chat1', title: 'Filed Chat', folderId: 'f1' };

  Object.assign(root.selectors, {
    getConversations: () => [
      { id: 'href:chat1', rawId: 'chat1', title: 'Filed Chat', isPinned: false },
      { id: 'href:chat2', rawId: 'chat2', title: 'Pinned Recent', isPinned: true },
    ],
  });
  root.features = {
    folders: {
      isEnabled: () => true,
      store: {
        state: { items: { chat1: filedItem } },
        getFlattenedTree: () => [{ folder: folderObj, depth: 0 }],
        getRecursiveItemCount: () => 1,
        save: () => {},
      },
      getFolderPathLabel: () => 'Infra',
      renderSection: () => {},
      openFolderEditorModal: (arg) => { editedFolder = arg; },
      openFiledConversation: (arg) => { openedItem = arg; },
    },
  };

  const items = root.palette.buildPaletteItems();
  const folderEntry = items.find((i) => i.id === 'folder:f1');
  const filedEntry = items.find((i) => i.id === 'filed:chat1');
  const recentEntry = items.find((i) => i.id === 'recent:href:chat2');
  const dupFiledInRecent = items.find((i) => i.id === 'recent:href:chat1');

  assert.ok(folderEntry && filedEntry && recentEntry);
  assert.equal(dupFiledInRecent, undefined);
  assert.equal(recentEntry.subtitle, 'Recent · Pinned');

  folderEntry.run();
  assert.strictEqual(editedFolder, folderObj);
  assert.equal(folderObj.collapsed, false);

  filedEntry.run();
  assert.strictEqual(openedItem, filedItem);
});

test('domToMarkdown handles KaTeX math, dynamic code fences, del, and nested lists', () => {
  const { root } = loadGroupirContext([
    'src/shared/dom.js',
    'src/gemini/routes.js',
    'src/gemini/dom-to-markdown.js',
  ]);
  const makeText = (val) => ({ nodeType: 3, nodeValue: val });
  const makeEl = (tag, { attrs = {}, classes = [], children = [], textContent = null, query = {} } = {}) => {
    const classSet = new Set(classes);
    const el = {
      nodeType: 1,
      tagName: tag.toUpperCase(),
      className: classes.join(' '),
      classList: { contains: (c) => classSet.has(c) },
      childNodes: children,
      children: children.filter((c) => c.nodeType === 1),
      textContent: textContent ?? children.map((c) => c.nodeValue || c.textContent || '').join(''),
      hasAttribute: (k) => k in attrs,
      getAttribute: (k) => (k in attrs ? attrs[k] : null),
      matches: (sel) => sel === tag.toLowerCase(),
      closest: () => null,
      querySelector: (sel) => query[sel] || null,
      querySelectorAll: () => [],
    };
    return el;
  };

  const katexSpan = makeEl('span', {
    classes: ['katex'],
    query: { 'annotation[encoding="application/x-tex"], annotation': makeEl('annotation', { textContent: 'x^2 + 1' }) },
  });
  const preBlock = makeEl('pre', {
    children: [makeEl('code', { classes: ['language-md'], textContent: '```js\n~~~\n```' })],
    query: { code: makeEl('code', { classes: ['language-md'], textContent: '```js\n~~~\n```' }) },
  });
  const nestedList = makeEl('ul', {
    children: [
      makeEl('li', {
        children: [
          makeText('Parent'),
          makeEl('ul', { children: [makeEl('li', { children: [makeText('Child')] })] }),
        ],
      }),
    ],
  });
  const delNode = makeEl('del', { children: [makeText('old')] });
  const container = makeEl('div', { children: [katexSpan, makeText(' '), delNode, nestedList, preBlock] });

  const md = root.selectors.domToMarkdown(container);
  assert.ok(md.includes('$x^2 + 1$'), `Expected KaTeX output, got: ${md}`);
  assert.ok(md.includes('~~old~~'), `Expected strikethrough, got: ${md}`);
  assert.ok(md.includes('- Parent\n  - Child'), `Expected clean nested indent, got: ${md}`);
  assert.ok(md.includes('````md\n```js\n~~~\n```\n````'), `Expected 4-backtick fence, got: ${md}`);
});
`````

### File: tools/antigravity-patch-watcher.py
```python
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
import secrets
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

MAX_PATCH_BYTES = 512 * 1024
PATCH_GLOB = "groupir-patch-*.md"
FM_RE = re.compile(r"^---\r?\n([\s\S]*?)\r?\n---\s*")
LOOPBACK_ADDR_RE = re.compile(r"^(?:127\.0\.0\.1|localhost|\[::1\]):(\d{1,5})$")
SAFE_LABEL_RE = re.compile(r"[^a-zA-Z0-9_./-]")


def is_valid_loopback_address(addr: str) -> bool:
    m = LOOPBACK_ADDR_RE.match(addr)
    if not m:
        return False
    port = int(m.group(1))
    return 1 <= port <= 65535


def read_regular_file_bounded(path: Path, max_bytes: int) -> bytes | None:
    if path.is_symlink():
        return None
    flags = os.O_RDONLY | getattr(os, "O_NOFOLLOW", 0)
    try:
        fd = os.open(path, flags)
    except OSError:
        return None
    try:
        st = os.fstat(fd)
        if not os.path.isfile(path) or st.st_size == 0 or st.st_size > max_bytes:
            return None
        with os.fdopen(fd, "rb") as fh:
            data = fh.read(max_bytes + 1)
        return None if (not data or len(data) > max_bytes) else data
    except OSError:
        try:
            os.close(fd)
        except OSError:
            pass
        return None


def write_new_file_nofollow(path: Path, data: bytes) -> None:
    flags = os.O_WRONLY | os.O_CREAT | os.O_EXCL | getattr(os, "O_NOFOLLOW", 0)
    fd = os.open(path, flags, 0o600)
    try:
        with os.fdopen(fd, "wb") as fh:
            fh.write(data)
    except Exception:
        try:
            os.close(fd)
        except OSError:
            pass
        raise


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
    tmp = state_path.with_name(f"{state_path.name}.{secrets.token_hex(6)}.tmp")
    write_new_file_nofollow(tmp, json.dumps(state, indent=2, sort_keys=True).encode("utf-8"))
    tmp.replace(state_path)


def trigger_antigravity_review(dest_path: Path, meta: dict, args: argparse.Namespace) -> bool:
    if args.no_api:
        return False
    addr = (args.ls_address or os.environ.get("ANTIGRAVITY_LS_ADDRESS", "")).strip()
    token = (args.csrf_token or os.environ.get("ANTIGRAVITY_CSRF_TOKEN", "")).strip()
    project_id = (args.project_id or os.environ.get("ANTIGRAVITY_PROJECT_ID", "")).strip()

    if not addr or not token:
        print(
            "[watcher] Routed to inbox (Level 2). Set ANTIGRAVITY_LS_ADDRESS & "
            "ANTIGRAVITY_CSRF_TOKEN to auto-open a review conversation (Level 3)."
        )
        return False

    if not is_valid_loopback_address(addr):
        print(f"[watcher] Refusing non-loopback LS address: {addr}", file=sys.stderr)
        return False

    raw_label = meta.get("repo") or dest_path.stem
    repo_label = SAFE_LABEL_RE.sub("", raw_label)[:80] or dest_path.stem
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
        raw = read_regular_file_bounded(src, MAX_PATCH_BYTES)
        if raw is None:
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
        if dest.exists() or dest.is_symlink():
            dest = inbox_dir / f"{src.stem}-{digest[:6]}{src.suffix}"

        try:
            write_new_file_nofollow(dest, raw)
            if args.move:
                src.unlink(missing_ok=True)
        except OSError as exc:
            print(f"[watcher] Failed to import {src.name}: {exc}", file=sys.stderr)
            continue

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
    parser.add_argument("--ls-address", default="", help="Override ANTIGRAVITY_LS_ADDRESS (loopback only)")
    parser.add_argument("--csrf-token", default="", help="Deprecated: prefer ANTIGRAVITY_CSRF_TOKEN env var")
    parser.add_argument("--project-id", default="", help="Override ANTIGRAVITY_PROJECT_ID")
    args = parser.parse_args()

    if args.csrf_token:
        print("[watcher] Warning: passing --csrf-token via CLI exposes it to local process listings; prefer ANTIGRAVITY_CSRF_TOKEN.", file=sys.stderr)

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
```

### File: tools/build-packages.py
```python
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
```

### File: tools/pack-codebase.py
```python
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
    ".agent",
    ".venv",
    "venv",
    "env",
    ".idea",
    ".vscode",
    ".pytest_cache",
    "coverage",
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
    "diff.md",
    "package-lock.json",
    "yarn.lock",
    "pnpm-lock.yaml",
    "cargo.lock",
    "poetry.lock",
    ".ds_store",
    ".env",
    ".npmrc",
    ".pypirc",
    ".netrc",
    "id_rsa",
    "id_ed25519",
    "id_ecdsa",
}

SENSITIVE_EXTS = {".pem", ".key", ".p12", ".pfx", ".crt", ".der", ".jks", ".keystore"}
SENSITIVE_NAME_RE = re.compile(
    r"^(?:\.env(?:\..+)?|credentials(?:\.[^/]+)?\.json|secrets?(?:\.[^/]+)?\.(?:json|ya?ml|toml|txt)|id_(?:rsa|ed25519|ecdsa).*)$",
    re.IGNORECASE,
)
SECRET_CONTENT_RE = re.compile(
    r"(?:\b(?:ghp_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,}|AKIA[0-9A-Z]{16})\b|-----BEGIN "
    + r"[A-Z ]*PRIVATE KEY-----)"
)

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
    if base in SKIP_FILENAMES or SENSITIVE_NAME_RE.match(base):
        return True
    if base.endswith(".min.js") or base.endswith(".min.css"):
        return True
    ext = Path(base).suffix.lower()
    if ext in BINARY_EXTS or ext in SENSITIVE_EXTS:
        return True
    return False


def safe_fence(text: str) -> str:
    longest = max((len(m.group(0)) for m in re.finditer(r"`{3,}", text)), default=2)
    return "`" * max(3, longest + 1)


def list_candidate_files(repo_root: Path, allow_untracked: bool = False) -> list[str]:
    tracked = git_output(repo_root, ["ls-files"])
    if tracked:
        return sorted(tracked.splitlines())
    if not allow_untracked:
        return []
    return sorted(
        p.relative_to(repo_root).as_posix()
        for p in repo_root.rglob("*")
        if not p.is_symlink() and p.is_file()
    )


def pack_repository(
    repo_root: Path,
    output_path: Path,
    repo_label: str = "",
    branch: str = "main",
    allow_untracked: bool = False,
) -> tuple[int, int]:
    sha = git_output(repo_root, ["rev-parse", "HEAD"])
    short_sha = sha[:7] if sha else "unknown"
    resolved_root = repo_root.resolve()
    files = []
    skipped = 0

    for rel in list_candidate_files(repo_root, allow_untracked=allow_untracked):
        if should_skip(rel):
            skipped += 1
            continue
        full = repo_root / rel
        if full.is_symlink() or not full.is_file():
            skipped += 1
            continue
        try:
            if not full.resolve().is_relative_to(resolved_root):
                skipped += 1
                continue
            raw = full.read_bytes()
        except OSError:
            skipped += 1
            continue
        if len(raw) > MAX_FILE_BYTES or b"\x00" in raw[:4096]:
            skipped += 1
            continue
        text = raw.decode("utf-8", errors="replace").replace("\r\n", "\n")
        if SECRET_CONTENT_RE.search(text):
            print(f"[pack-codebase] Skipped potential secret file: {rel}", file=sys.stderr)
            skipped += 1
            continue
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
    parser.add_argument("--allow-untracked", action="store_true", help="Fallback to directory walk when not inside a git repo")
    args = parser.parse_args()

    count, size = pack_repository(
        args.repo_dir.resolve(),
        args.output.resolve(),
        args.repo_label,
        args.branch,
        allow_untracked=args.allow_untracked,
    )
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
```
