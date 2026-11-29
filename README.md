# ReGroupIni — Firefox Quality of Life Extension for Gemini

Lightweight Firefox Manifest V3 extension adding **Quality of Life** features directly to [gemini.google.com/app](https://gemini.google.com/app).

## Features

### Conversation Folders (ChatGPT Projects style — toggleable in popup)
- **Native sidebar section**: collapsible **Folders** list right above **Recent**, matching Gemini's Light and Dark Material 3 themes.
- **Simple 1-level organization**: create, rename, color-code, and delete folders (deleting a folder never deletes Gemini chats — they return safely to *Recent*).
- **Effortless filing**:
  - **Drag & Drop** conversations from *Recent* into a folder, between folders, or back to *Recent*.
  - **Bulk Move** directly from multi-select mode (`Select` → **Move**).
  - **Hide filed chats from Recent** enabled by default to keep *Recent* uncluttered (switchable to subtle colored badges in the popup).
- **New chat in folder (`+`) & local default instructions**: start a new `/app` conversation directly inside a folder — optionally pre-filling the Gemini prompt with your local per-folder instructions — and auto-file the chat once created (zero reliance on Gems).
- **Instant access to older chats**: folders store local references (`browser.storage.local`, scoped per Google account) so older chats remain 1 click away even when not loaded in *Recent*.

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
