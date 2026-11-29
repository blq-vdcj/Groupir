# ReGroupIni — Firefox Quality of Life Extension for Gemini

Lightweight Firefox Manifest V3 extension adding **Quality of Life** features directly to [gemini.google.com/app](https://gemini.google.com/app).

## Features

### Firefox Sync & Portable JSON Backup
- **Native multi-device Firefox Sync (`browser.storage.sync`)**: automatically synchronizes settings, folders, subfolders, local instructions, filed chat mappings, and Trash across all your Firefox profiles using Firefox's built-in end-to-end encrypted Sync (zero external servers, zero extra permissions).
- **Compression, Sharding & Conflict-Free Merge**: automatically compresses payloads with native `gzip` (`CompressionStream`), shards under 8 KB per key, tracks live quota (`KB / 100 KB`), and resolves concurrent edits across devices with Last-Write-Wins + 30-day tombstones.
- **Dedicated Sync & Backup page (`options_ui`)**: export portable `.json` backups (with optional Trash inclusion), import with **Merge** or **Replace** modes (strictly validated, max 5 MB), and independently reset local or Firefox Sync cloud data.

### Notion-Style Folders & Subfolders (toggleable in popup)
- **Folders sidebar tree**: collapsible **Folders** section right above **Recent** with Notion-inspired rounded-square badges, vertical indent guide lines, and clean hover action icons (`+` new chat, new subfolder, `⋯` edit).
- **Rich visual customization**: 16 curated colors + custom color picker, 20 built-in vector SVG icons, 24 quick-pick emojis (plus any custom emoji/character), and 3 badge styles (**Filled**, **Soft**, **Outline**).
- **Full hierarchical CRUD (up to 3 levels)**: create, rename, nest/promote via Location picker or Drag & Drop, delete individually or **bulk delete folders** directly from Selection Mode.
- **Effortless filing**: Drag & Drop conversations or folders, **Bulk Move** (`Select` → **Move**), and **Hide filed chats from Recent** enabled by default (switchable to subtle colored badges in the popup).
- **New chat in folder/subfolder (`+`) & local default instructions**: opens a fresh `/app` chat, pre-fills local folder instructions (with automatic parent folder inheritance), and auto-files the new conversation upon creation (zero reliance on Gems).

### Trash & Configurable Auto-Purge (toggleable in popup)
- **Safe reversible deletions**: deleted conversations and folders move instantly to **Trash** instead of being permanently wiped immediately.
- **Flexible auto-purge schedule**: choose **30 min**, **1 hour**, **1 day**, or **Manual only** — switchable anytime from the popup or right inside the Trash modal.
- **1-click Restore & 2-step Empty Trash**: restore individual folders or conversations (back into their original folder if it exists, or into *Recent*), **Restore all**, or permanently purge with 2-step confirmation and stealth background progress.

### Multi-Select & Silent Bulk Delete (Conversations & Folders)
- **Native sidebar trigger**: clean **Select** button next to **Recent** (also accessible from the toolbar popup or via `Alt + Shift + S`).
- **Select both Recent chats and Folders**: toolbar docks above **Folders**, with a master folder checkbox, **`Shift + Click`** range selection, **All / None**, **Invert**, and **Load more** (`↓`).
- **Pinned protection**: pinned conversations are excluded by default.
- **Zero data collection**: 100% local + native Firefox Sync (`data_collection_permissions: ["none"]`), minimal permissions (`storage`, `activeTab`).

## Quick Install in Firefox (Development / Testing)

1. Open `about:debugging#/runtime/this-firefox` in Firefox.
2. Click **Load Temporary Add-on…**.
3. Select `manifest.json` at the root of this project (`/home/blq/ReGroupIni/manifest.json`).
4. Open (or reload with `Ctrl + Shift + R`) `https://gemini.google.com/app`.

## Package for Firefox / AMO

```bash
mkdir -p dist && zip -r dist/regroupini-v0.6.0.zip manifest.json icons src
```

Upload `dist/regroupini-v0.6.0.zip` (containing only `manifest.json`, `icons/`, and `src/`) to Mozilla AMO.

## Project Architecture

```text
ReGroupIni/
├── manifest.json                     # Firefox Manifest V3 (gecko >= 140, gecko_android >= 142)
├── icons/                            # PNG icons (48, 96, 128)
└── src/
    ├── shared/                       # Reusable primitives (UI-agnostic)
    │   ├── settings.js               # Persistent preferences (browser.storage.local)
    │   ├── icons.js                  # Shared SVG paths, color/icon catalogs & visual validators
    │   ├── dom.js                    # Safe DOM builders, waitFor, hover, click, canonicalKey
    │   ├── feedback.js               # Light/dark theme sync & Material 3 Toast notifications
    │   ├── sync-codec.js             # Gzip packing, sharding (<8 KB), LWW merge & JSON backup codec
    │   └── sync-engine.js            # Firefox Sync orchestrator (storage.sync <-> storage.local)
    ├── gemini/                       # Gemini DOM adapter layer (only layer with site selectors)
    │   ├── routes.js                 # URL/account parsing, ownership & clean text helpers
    │   ├── sidebar.js                # Sidebar root, Recent/Pinned conversations, vertical mount
    │   ├── overlays.js               # Overlay menus, dialogs, new-chat button, prompt editor
    │   └── deleter.js                # Stealth sequential deletion engine with abort support
    ├── features/
    │   ├── trash/                    # Trash & Auto-Purge feature (30m / 1h / 1d / manual)
    │   │   ├── store.js              # Account-scoped trash storage, tombstones & expiry queries
    │   │   ├── modal.js              # Trash modal UI (policy selector, restore/purge, progress)
    │   │   └── controller.js         # Lifecycle, sidebar trigger, row hiding & purge engine
    │   ├── folders/                  # Notion-style Folders & Subfolders feature
    │   │   ├── store.js              # Storage, tombstones, tree queries, CRUD & folder delete
    │   │   ├── badge.js              # Rounded-square badge renderer (Filled/Soft/Outline)
    │   │   ├── new-chat.js           # "+" new chat in folder, local instructions & floating pill
    │   │   ├── tree-view.js          # Recursive sidebar tree, Recent badges & drag-and-drop
    │   │   ├── editor-modal.js       # Create/Edit folder modal (colors, icons, emojis, parent)
    │   │   ├── move-modal.js         # Move selected conversations to folder picker
    │   │   └── controller.js         # Lifecycle coordinator, selection state & public API
    │   └── bulk-delete/              # Multi-select & Silent Bulk Delete feature
    │       ├── toolbar.js            # Sidebar "Select" trigger & sticky Selection Toolbar
    │       ├── confirm-modal.js      # Scrollable confirmation modal (Trash vs Direct mode)
    │       └── controller.js         # Selection state, Shift+Click, capture listeners & runner
    ├── content/
    │   ├── main.js                   # SPA bootstrap, route watcher, sync init & popup bridge
    │   └── styles/                   # Modular Material 3 stylesheets
    │       ├── tokens.css            # Light & dark theme CSS custom properties
    │       ├── components.css        # Shared buttons, checkboxes, modals, toasts & stealth CSS
    │       ├── bulk-delete.css       # Select trigger, selection toolbar & row states
    │       ├── folders.css           # Folder tree, badges, pending pill & studio modals
    │       └── trash.css             # Hidden trashed rows, Trash trigger & Trash modal
    ├── options/                      # Dedicated Sync & Backup page (options_ui tab)
    │   ├── options.html
    │   ├── options.css
    │   └── options.js
    └── popup/                        # Firefox toolbar popup
        ├── popup.html
        ├── popup.css
        └── popup.js
```
