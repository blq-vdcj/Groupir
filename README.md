# ReGroupIni — Firefox Quality of Life Extension for Gemini

Lightweight Firefox Manifest V3 extension adding **Quality of Life** features directly to [gemini.google.com/app](https://gemini.google.com/app).

## Features

### Notion-Style Workspaces & Subfolders (toggleable in popup)
- **Workspaces sidebar tree**: collapsible **Workspaces** section right above **Recent** with Notion-inspired rounded-square initial/emoji badges, vertical indent guide lines, and clean hover action icons (`+` new chat, new subfolder, `⋯` edit).
- **Full hierarchical CRUD (up to 3 levels)**: create, rename, customize icon/emoji & color, nest/promote via parent selector or Drag & Drop, and safely delete any workspace or subfolder (chats return to *Recent* and child subfolders move up cleanly — nothing is ever lost).
- **Effortless filing**:
  - **Drag & Drop** conversations from *Recent* into any workspace/subfolder, between folders, back to *Recent*, or drag folders to nest/promote them.
  - **Bulk Move** directly from multi-select mode (`Select` → **Move**) with a full indented workspace/subfolder picker.
  - **Hide filed chats from Recent** enabled by default (switchable to compact colored badges in the popup).
- **New chat in workspace/subfolder (`+`) & local default instructions**: opens a fresh `/app` chat, pre-fills local folder instructions (with automatic parent workspace inheritance), and auto-files the new conversation upon creation (zero reliance on Gems).
- **Instant access to older chats**: stored locally per Google account in `browser.storage.local`.

### Multi-Select & Silent Bulk Delete for "Recent" Conversations
- **Native sidebar trigger**: clean **Select** button next to **Recent** (also accessible from the toolbar popup or via `Alt + Shift + S`).
- **Pinned protection**: pinned conversations are excluded by default (configurable in the popup).
- **Fast selection**: click anywhere on a row, **`Shift + Click`** for range selection, **All / None**, **Invert**, and **Load more** (`↓`).
- **Imperceptible background deletion**: scrollable confirmation list of all selected chats, calm progress bar with instant **Stop**, and stealth suppression of Gemini's intermediate menus, dialogs, and snackbars.
- **Zero data collection**: 100% local (`data_collection_permissions: ["none"]`), minimal permissions (`storage`, `activeTab`).

## Quick Install in Firefox (Development / Testing)

1. Open `about:debugging#/runtime/this-firefox` in Firefox.
2. Click **Load Temporary Add-on…**.
3. Select `manifest.json` at the root of this project (`/home/blq/ReGroupIni/manifest.json`).
4. Open (or reload with `Ctrl + Shift + R`) `https://gemini.google.com/app`.

## Package for Firefox / AMO

```bash
mkdir -p dist && zip -r dist/regroupini-v0.2.0.zip manifest.json icons src
```

Upload `dist/regroupini-v0.2.0.zip` (containing only `manifest.json`, `icons/`, and `src/`) to Mozilla AMO.

## Project Architecture

```text
ReGroupIni/
├── manifest.json                 # Firefox Manifest V3 (gecko >= 140, gecko_android >= 142)
├── icons/                        # PNG icons (48, 96, 128)
└── src/
    ├── shared/
    │   ├── settings.js           # Persistent preferences (browser.storage.local)
    │   └── dom-helpers.js        # Safe DOM builders, waitFor, hover, theme, toast
    ├── gemini/
    │   ├── selectors.js          # Resilient DOM selectors & prompt editor helpers
    │   └── deleter.js            # Stealth sequential deletion engine with abort support
    ├── features/
    │   ├── folders.js            # QoL module: folders, drag & drop, new chat + local instructions
    │   └── bulk-delete.js        # QoL module: multi-select, bulk move & silent bulk delete
    ├── content/
    │   ├── main.js               # SPA bootstrap, route watcher & popup bridge
    │   └── styles.css            # Material 3 styles (light/dark + stealth rules)
    └── popup/
        ├── popup.html            # Firefox toolbar popup
        ├── popup.css
        └── popup.js
```
