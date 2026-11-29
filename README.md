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
- **Safe reversible deletions**: deleted conversations and folders (including **Drag & Drop** directly onto **Trash**) move instantly to **Trash** instead of being permanently wiped immediately.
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
mkdir -p dist && zip -r dist/regroupini-v0.6.3.zip manifest.json icons src
```

Upload `dist/regroupini-v0.6.3.zip` (containing only `manifest.json`, `icons/`, and `src/`) to Mozilla AMO.

## Project Architecture

```text
ReGroupIni/
├── manifest.json                     # Firefox Manifest V3 (gecko >= 140, gecko_android >= 142)
├── icons/                            # PNG icons (48, 96, 128)
└── src/
    ├── shared/                       # Reusable primitives & canonical data schemas
    │   ├── settings.js               # Persistent preferences (browser.storage.local)
    │   ├── icons.js                  # Shared SVG paths, color/icon catalogs & visual validators
    │   ├── dom.js                    # Safe DOM builders, waitFor, hover, click, canonicalKey
    │   ├── feedback.js               # Light/dark theme sync & Material 3 Toast notifications
    │   ├── modal.js                  # Shared Material 3 modal shell & header builder
    │   └── schema.js                 # Single source of truth for storage keys, sanitizers & hierarchy
    ├── sync/                         # Firefox Sync & Portable JSON Backup layer
    │   ├── compression.js            # UTF-8 byte counter, FNV-1a hash, chunked Base64 & native gzip
    │   ├── merge.js                  # Entity-level LWW + 30-day tombstones merge engine
    │   ├── codec.js                  # Sync storage packing, <7 KB chunk sharding & quota checks
    │   ├── backup.js                 # Portable JSON backup serializer & strict validator (max 5 MB)
    │   └── engine.js                 # Firefox Sync orchestrator (storage.sync <-> storage.local)
    ├── gemini/                       # Gemini DOM adapter layer (only layer with site selectors)
    │   ├── routes.js                 # URL/account parsing, ownership & clean text helpers
    │   ├── sidebar.js                # Sidebar root, vertical mount, scroller & load-more
    │   ├── conversations.js          # Conversation ID/title/pinned extraction & actions lookup
    │   ├── overlays.js               # Overlay menus, dialogs, new-chat button, prompt editor
    │   └── deleter.js                # Stealth sequential deletion engine with abort support
    ├── features/
    │   ├── trash/                    # Trash & Auto-Purge feature (30m / 1h / 1d / manual)
    │   │   ├── store.js              # Account-scoped trash storage, tombstones & expiry queries
    │   │   ├── purge-runner.js       # Auto-purge scheduler & stealth background purge runner
    │   │   ├── modal.js              # Trash modal UI (policy selector, restore/purge, progress)
    │   │   └── controller.js         # Lifecycle, sidebar trigger, row hiding & public API
    │   ├── folders/                  # Notion-style Folders & Subfolders feature
    │   │   ├── store.js              # Storage, tombstones, tree queries, CRUD & folder delete
    │   │   ├── badge.js              # Rounded-square badge renderer (Filled/Soft/Outline)
    │   │   ├── new-chat.js           # "+" new chat in folder, local instructions & floating pill
    │   │   ├── drag-drop.js          # Conversation & folder drag-and-drop wiring
    │   │   ├── recent-sync.js        # Recent list sync (hide filed chats / pill badges / drag)
    │   │   ├── tree-view.js          # Recursive Material 3 sidebar folder tree
    │   │   ├── studio-controls.js    # Color picker & Icon/Emoji/Style studio controls
    │   │   ├── editor-modal.js       # Create/Edit folder modal (name, parent, instructions)
    │   │   ├── move-modal.js         # Move selected conversations to folder picker
    │   │   └── controller.js         # Lifecycle coordinator, selection state & public API
    │   └── bulk-delete/              # Multi-select & Silent Bulk Delete feature
    │       ├── row-selection.js      # Sidebar row checkboxes, Shift+Click & capture guards
    │       ├── toolbar.js            # Sidebar "Select" trigger & sticky Selection Toolbar
    │       ├── confirm-modal.js      # Scrollable confirmation modal (Trash vs Direct mode)
    │       ├── executor.js           # Trash soft-delete & permanent stealth deletion runners
    │       └── controller.js         # Selection state coordinator, shortcuts & public API
    ├── content/
    │   ├── main.js                   # SPA bootstrap, route watcher, sync init & popup bridge
    │   └── styles/                   # Modular Material 3 stylesheets
    │       ├── tokens.css            # Light & dark theme CSS custom properties
    │       ├── components.css        # Shared pills, buttons, checkboxes, panels & form controls
    │       ├── overlays.css          # Shared Material 3 modal shell/headers & toast pills
    │       ├── stealth.css           # Stealth deletion overlay suppression rules
    │       ├── bulk-delete.css       # Select trigger, selection toolbar & row states
    │       ├── folders-tree.css      # Folder tree, badges, hover actions & pending pill
    │       ├── folders-modals.css    # Folder editor, color/icon studio & move modals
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
