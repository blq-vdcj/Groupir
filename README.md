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
