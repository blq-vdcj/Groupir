# Codebase Diff: blq-vdcj/Groupir

- **Source branch**: `main`
- **Base commit**: `0bbd8a08423c5af0eb5fc7f43fdb26e19225c70e` (`0bbd8a0`)
- **Head commit**: `6c17254ae0079cc16c26e778c064023ea2758304` (`6c17254`)
- **Generated at**: `2026-12-08T22:57:50Z`
- **Changed text files**: 6

## Changed Files
- `README.md`
- `manifest.json`
- `src/options/options.html`
- `src/popup/popup.html`
- `src/sync/backup-ops.js`
- `src/sync/backup.js`

## Unified Diff
````diff
diff --git a/README.md b/README.md
index 3152a2e..e4a2a4c 100644
--- a/README.md
+++ b/README.md
@@ -7,7 +7,7 @@
   <p>
     <img src="https://img.shields.io/badge/Firefox-Manifest%20V3-FF7139?logo=firefoxbrowser&logoColor=white" alt="Firefox MV3" />
     <img src="https://img.shields.io/badge/Chrome-Manifest%20V3-4285F4?logo=googlechrome&logoColor=white" alt="Chrome MV3" />
-    <img src="https://img.shields.io/badge/Version-1.4.0-0b57d0" alt="Version 1.4.0" />
+    <img src="https://img.shields.io/badge/Version-1.4.1-0b57d0" alt="Version 1.4.1" />
     <img src="https://img.shields.io/badge/Privacy-Zero%20Data%20Collection-146c2e" alt="Zero Data Collection" />
     <img src="https://img.shields.io/badge/License-MIT-64748b" alt="MIT License" />
   </p>
@@ -162,7 +162,7 @@ Install the signed extension directly from **addons.mozilla.org** (Firefox `>= 1
 After installing, right-click the Groupir toolbar icon and choose **Always allow on gemini.google.com** (Firefox Manifest V3 requires granting host access once), then reload Gemini (`Ctrl + Shift + R`).
 
 ### From Chrome Web Store (Chrome / Chromium)
-Install directly from the **Chrome Web Store** (or load the unpacked `dist/groupir-v1.4.0-chrome.zip` archive via `chrome://extensions` with **Developer mode** enabled), then open or reload `https://gemini.google.com/app`.
+Install directly from the **Chrome Web Store** (or load the unpacked `dist/groupir-v1.4.1-chrome.zip` archive via `chrome://extensions` with **Developer mode** enabled), then open or reload `https://gemini.google.com/app`.
 
 ### Local Development / Testing (Firefox)
 1. Open `about:debugging#/runtime/this-firefox` in Firefox.
@@ -179,8 +179,8 @@ python3 tools/build-packages.py
 ```
 
 This generates both release archives in `dist/` (containing only `manifest.json`, `_locales/`, `icons/`, and `src/` — `docs/`, `.agent/`, `.github/`, `tests/`, and `tools/` are excluded):
-- **Firefox (AMO)**: `dist/groupir-v1.4.0-firefox.zip` (and `.xpi`) — with `browser_specific_settings` and `background.scripts`.
-- **Chrome (Chrome Web Store)**: `dist/groupir-v1.4.0-chrome.zip` — with `background.service_worker` (`src/background/service-worker.js`) and no Gecko-only keys.
+- **Firefox (AMO)**: `dist/groupir-v1.4.1-firefox.zip` (and `.xpi`) — with `browser_specific_settings` and `background.scripts`.
+- **Chrome (Chrome Web Store)**: `dist/groupir-v1.4.1-chrome.zip` — with `background.service_worker` (`src/background/service-worker.js`) and no Gecko-only keys.
 
 ### Run Automated Tests & Security Audit
 ```bash
@@ -191,6 +191,7 @@ python3 tests/run_tests.py
 
 ## Changelog
 
+- **`v1.4.1`**: Fixed Trash permanent purge & bulk delete on Gemini's new `gds-sidenav-list` DOM — resolved `querySelector` tree-order trap in `findActionsMenuButton()` (`src/gemini/conversations.js`) that matched the outer `[data-test-id="actions-menu-button"]` wrapper instead of the inner `<button class="mat-mdc-menu-trigger" aria-haspopup="menu">`.
 - **`v1.4.0`**: **Fork / Continue in a fresh chat** (`Alt + Shift + F`, `⑂` dock button — summarizes context, opens a fresh chat in the same folder, carries over the linked GitHub repo, and pre-fills the prompt), **Wide Mode (Standard / Wide / Full width) + Zen Mode** (`Alt + Shift + Z`), and **fixed Trash permanent purge on Gemini's new `gds-sidenav-list` DOM** (`button.mat-mdc-menu-trigger[aria-haspopup="menu"]`, instant stealth row box, clean `.click()` trigger, and `.cdk-overlay-container` / `:popover-open` menu scanning).
 - **`v1.3.8`**: **Full 10-domain audit fixes & Popup Sync/Backup redesign** — separated **Sync** (conditional controls shown only when toggled on) and **Backup & Import** into independent popup sections, added `Usage limits (5h / 7d)` popup toggle (`showUsageLimits`), hardened Chrome MV3 Service Worker tab tracking (`storage.session`), wired all 13 missing `data-i18n` keys + CI unused-locale guard, aligned `tab-bridge.js` Gemini URL detection, and added keyboard focus trap + focus restore to all modals (`0` files over 250 lines).
 - **`v1.3.7`**: Fixed Trash permanent purge reliability (`ensureSidebarExpanded()` in `src/gemini/deleter.js` for collapsed/mobile sidebars, real bounding box on `.rgi-row-pending-delete.rgi-force-actions` in `src/content/styles/stealth.css`, explicit error reasons in `purge-runner.js`), and refreshed all 11 showcase screenshots with the unified `v1.3.7` bottom-right dual-gauge dock.
diff --git a/manifest.json b/manifest.json
index 8f6a890..684f356 100644
--- a/manifest.json
+++ b/manifest.json
@@ -3,7 +3,7 @@
   "default_locale": "en",
   "name": "Groupir - Gemini Quality of Life",
   "short_name": "Groupir",
-  "version": "1.4.0",
+  "version": "1.4.1",
   "description": "__MSG_extDescription__",
   "browser_specific_settings": {
     "gecko": {
diff --git a/src/options/options.html b/src/options/options.html
index 1a30316..9aa5352 100644
--- a/src/options/options.html
+++ b/src/options/options.html
@@ -20,7 +20,7 @@
           <p class="subtitle" data-i18n="optionsSubtitle">Multi-device Firefox Sync &amp; portable JSON backups</p>
         </div>
       </div>
-      <span class="version-badge" id="version-badge">v1.4.0</span>
+      <span class="version-badge" id="version-badge">v1.4.1</span>
     </header>
 
     <div class="banner" id="feedback-banner" role="status" aria-live="polite" hidden></div>
diff --git a/src/popup/popup.html b/src/popup/popup.html
index 4c67c4b..65df9f2 100644
--- a/src/popup/popup.html
+++ b/src/popup/popup.html
@@ -17,7 +17,7 @@
         <h1>Groupir</h1>
         <p class="subtitle">Quality of Life · Gemini</p>
       </div>
-      <span class="version-badge" id="version-badge">v1.4.0</span>
+      <span class="version-badge" id="version-badge">v1.4.1</span>
     </header>
 
     <section class="status-card" id="status-card">
diff --git a/src/sync/backup-ops.js b/src/sync/backup-ops.js
index 30032e8..4dd622c 100644
--- a/src/sync/backup-ops.js
+++ b/src/sync/backup-ops.js
@@ -35,7 +35,7 @@
 
     async exportBackup({ includeTrash = true } = {}) {
       const snap = await this.readLocalSnapshot();
-      const version = this.api?.runtime?.getManifest?.()?.version || '1.4.0';
+      const version = this.api?.runtime?.getManifest?.()?.version || '1.4.1';
       if (root.sync?.writeLocalMeta) {
         await root.sync.writeLocalMeta(this.api, { lastBackupAt: Date.now() });
       }
diff --git a/src/sync/backup.js b/src/sync/backup.js
index d80dd81..7d9d250 100644
--- a/src/sync/backup.js
+++ b/src/sync/backup.js
@@ -11,7 +11,7 @@
   const BACKUP_SCHEMA_VERSION = 1;
   const MAX_BACKUP_BYTES = 5 * 1024 * 1024; // 5 MB safety cap
 
-  function buildBackupObject(snap, { includeTrash = true, extensionVersion = '1.4.0' } = {}) {
+  function buildBackupObject(snap, { includeTrash = true, extensionVersion = '1.4.1' } = {}) {
     const foldersOut = {};
     for (const [accKey, acc] of Object.entries(snap.foldersAccounts || {})) {
       if (!isSafeKey(accKey)) continue;
````
