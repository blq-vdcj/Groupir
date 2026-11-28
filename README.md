# ReGroupIni — Firefox Quality of Life Extension for Gemini

Firefox Manifest V3 extension adding **Quality of Life** tools directly to [gemini.google.com/app](https://gemini.google.com/app).

## Current Features

### Multi-Select & Silent Bulk Delete for "Recent" Conversations
- **Native sidebar trigger**: adds a clean **Select** button next to the **Recent** section (also accessible from the toolbar popup or via `Alt + Shift + S`).
- **Pinned protection**: pinned conversations are automatically excluded by default (configurable in the popup).
- **Fast selection**:
  - Click anywhere on a row (or its checkbox) to toggle selection without navigating away from your current chat.
  - **`Shift + Click`** to select or deselect a range at once.
  - **All / None**, **Invert selection**, and **Load more** (`↓`) to pull in older recent chats.
- **Imperceptible background deletion**:
  - Single confirmation dialog listing the selected conversations before starting.
  - Selected rows collapse cleanly in one motion while Gemini's intermediate menus, confirmation popups, backdrops, scroll jumps, and "Chat deleted" snackbars stay completely hidden in stealth mode.
  - Calm progress bar with an instant **Stop** button and configurable pacing (`300 ms` / `450 ms` / `800 ms`).
- **Adaptive theme**: matches Gemini's Light and Dark modes automatically.
- **Multi-locale Gemini compatibility**: the extension UI is in English while its DOM selectors work across English, French (`Récentes`), German, Spanish, Italian, Portuguese, and other Gemini UI languages.
- **Zero data collection**: 100% local (`data_collection_permissions: ["none"]`).

## Quick Install in Firefox (Development / Testing)

1. Open `about:debugging#/runtime/this-firefox` in Firefox.
2. Click **Load Temporary Add-on…**.
3. Select `manifest.json` at the root of this project (`/home/blq/ReGroupIni/manifest.json`).
4. Open (or reload with `F5`) `https://gemini.google.com/app`.

## Package for Firefox / AMO

```bash
./scripts/package.sh
```

Clean packages (containing only `manifest.json`, `icons/`, and `src/`) are written to `dist/regroupini-v<version>.zip` and `dist/regroupini-v<version>.xpi`.
> **Firefox note**: permanent installation outside temporary mode requires signing via Mozilla AMO (listed or unlisted) or Firefox Developer Edition / Nightly with `xpinstall.signatures.required = false`.

## Project Architecture

Structured modularly so additional Gemini QoL modules can be added cleanly under `src/features/`:

```text
ReGroupIni/
├── manifest.json                 # Firefox Manifest V3 (gecko >= 140, gecko_android >= 142)
├── icons/                        # PNG icons (48, 96, 128)
├── src/
│   ├── shared/
│   │   ├── settings.js           # Persistent preferences (browser.storage.local)
│   │   └── dom-helpers.js        # Safe DOM builders, waitFor, hover, theme detection
│   ├── gemini/
│   │   ├── selectors.js          # Resilient DOM selectors (data-test-id + fallbacks)
│   │   └── deleter.js            # Stealth sequential deletion engine with abort support
│   ├── features/
│   │   └── bulk-delete.js        # QoL module: multi-select & bulk delete UI
│   ├── content/
│   │   ├── main.js               # SPA bootstrap, route watcher & popup bridge
│   │   └── styles.css            # Material 3 styles (light/dark + stealth rules)
│   └── popup/
│       ├── popup.html            # Firefox toolbar popup
│       ├── popup.css
│       └── popup.js
└── scripts/
    └── package.sh                # AMO / Firefox packaging script (.zip & .xpi)
```

### Maintenance if Google Changes Gemini's DOM

All Gemini-specific selectors live in `src/gemini/selectors.js` (prioritizing stable `data-test-id` attributes, then Material icons, then localized labels). Enable **Debug logs** in the popup to inspect DOM diagnostics in the DevTools console (`F12`).
