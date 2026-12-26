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
