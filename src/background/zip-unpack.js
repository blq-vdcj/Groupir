(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});

  const MAX_ZIP_BYTES = 10 * 1024 * 1024; // 10 MiB compressed archive cap
  const MAX_ENTRIES = 2000;
  const MAX_FILE_BYTES = 150 * 1024; // 150 KiB per source file
  const MAX_TOTAL_TEXT_BYTES = 2 * 1024 * 1024; // 2 MiB total unpacked Markdown cap

  const SKIP_DIRS = new Set([
    'node_modules',
    'dist',
    'build',
    '.git',
    'vendor',
    '__pycache__',
    '.next',
    '.nuxt',
    'coverage',
    'target',
    'screenshots',
  ]);

  const SKIP_FILENAMES = new Set([
    'package-lock.json',
    'yarn.lock',
    'pnpm-lock.yaml',
    'cargo.lock',
    'poetry.lock',
    'composer.lock',
    'gemfile.lock',
    '.ds_store',
  ]);

  const BINARY_EXTS = new Set([
    'png', 'jpg', 'jpeg', 'gif', 'webp', 'ico', 'bmp', 'tiff', 'psd', 'avif',
    'pdf', 'zip', 'xpi', 'gz', 'tgz', 'tar', '7z', 'rar', 'bz2', 'xz',
    'woff', 'woff2', 'ttf', 'otf', 'eot',
    'mp3', 'wav', 'ogg', 'flac', 'mp4', 'mov', 'avi', 'webm', 'mkv',
    'wasm', 'exe', 'dll', 'so', 'dylib', 'pyc', 'pyo', 'class', 'jar', 'bin',
    'db', 'sqlite', 'sqlite3', 'min.js', 'min.css',
  ]);

  const EXT_TO_LANG = {
    js: 'js', mjs: 'js', cjs: 'js', jsx: 'jsx', ts: 'ts', tsx: 'tsx',
    json: 'json', css: 'css', scss: 'scss', html: 'html', htm: 'html',
    xml: 'xml', svg: 'xml', md: 'markdown', py: 'python', sh: 'bash',
    bash: 'bash', yml: 'yaml', yaml: 'yaml', toml: 'toml', rs: 'rust',
    go: 'go', java: 'java', kt: 'kotlin', rb: 'ruby', php: 'php',
    c: 'c', h: 'c', cpp: 'cpp', hpp: 'cpp', cs: 'csharp', sql: 'sql',
  };

  function shouldSkipPath(relPath) {
    if (!relPath || relPath.endsWith('/') || relPath.includes('..') || relPath.startsWith('/')) {
      return true;
    }
    const parts = relPath.split('/');
    for (let i = 0; i < parts.length - 1; i += 1) {
      if (SKIP_DIRS.has(parts[i].toLowerCase())) return true;
    }
    const base = parts[parts.length - 1].toLowerCase();
    if (SKIP_FILENAMES.has(base)) return true;
    if (base.endsWith('.min.js') || base.endsWith('.min.css')) return true;
    const dotIdx = base.lastIndexOf('.');
    if (dotIdx > 0) {
      const ext = base.slice(dotIdx + 1);
      if (BINARY_EXTS.has(ext)) return true;
    }
    return false;
  }

  function langForPath(relPath) {
    const dotIdx = relPath.lastIndexOf('.');
    if (dotIdx < 0) return '';
    return EXT_TO_LANG[relPath.slice(dotIdx + 1).toLowerCase()] || '';
  }

  function findEocdOffset(bytes, view) {
    const minOff = Math.max(0, bytes.length - 65557);
    for (let i = bytes.length - 22; i >= minOff; i -= 1) {
      if (view.getUint32(i, true) === 0x06054b50) return i;
    }
    return -1;
  }

  async function inflateRawWithCap(compressedBytes, maxBytes) {
    if (typeof DecompressionStream === 'undefined') {
      throw new Error('DecompressionStream unavailable');
    }
    const ds = new DecompressionStream('deflate-raw');
    const writer = ds.writable.getWriter();
    writer.write(compressedBytes).catch(() => {});
    writer.close().catch(() => {});

    const reader = ds.readable.getReader();
    const chunks = [];
    let total = 0;
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > maxBytes) {
        await reader.cancel().catch(() => {});
        throw new Error('Entry exceeds size cap');
      }
      chunks.push(value);
    }
    const out = new Uint8Array(total);
    let offset = 0;
    for (const chunk of chunks) {
      out.set(chunk, offset);
      offset += chunk.byteLength;
    }
    return out;
  }

  function containsNullByte(bytes) {
    const limit = Math.min(bytes.length, 4096);
    for (let i = 0; i < limit; i += 1) {
      if (bytes[i] === 0) return true;
    }
    return false;
  }

  function parseCentralDirectory(bytes) {
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const eocdOff = findEocdOffset(bytes, view);
    if (eocdOff < 0) throw new Error('Invalid ZIP archive (missing EOCD)');

    const cdCount = view.getUint16(eocdOff + 10, true);
    const cdOffset = view.getUint32(eocdOff + 16, true);
    const decoder = new TextDecoder('utf-8');
    const entries = [];

    let ptr = cdOffset;
    const maxCount = Math.min(cdCount, MAX_ENTRIES);
    for (let i = 0; i < maxCount && ptr + 46 <= bytes.length; i += 1) {
      if (view.getUint32(ptr, true) !== 0x02014b50) break;
      const method = view.getUint16(ptr + 10, true);
      const compSize = view.getUint32(ptr + 20, true);
      const uncompSize = view.getUint32(ptr + 24, true);
      const nameLen = view.getUint16(ptr + 28, true);
      const extraLen = view.getUint16(ptr + 30, true);
      const commentLen = view.getUint16(ptr + 32, true);
      const localOff = view.getUint32(ptr + 42, true);

      const rawName = decoder.decode(bytes.subarray(ptr + 46, ptr + 46 + nameLen));
      entries.push({ rawName, method, compSize, uncompSize, localOff });
      ptr += 46 + nameLen + extraLen + commentLen;
    }
    return entries;
  }

  async function extractEntryBytes(bytes, view, entry) {
    const off = entry.localOff;
    if (off + 30 > bytes.length || view.getUint32(off, true) !== 0x04034b50) return null;
    const nameLen = view.getUint16(off + 26, true);
    const extraLen = view.getUint16(off + 28, true);
    const dataStart = off + 30 + nameLen + extraLen;
    const dataEnd = dataStart + entry.compSize;
    if (dataEnd > bytes.length) return null;

    const slice = bytes.subarray(dataStart, dataEnd);
    if (entry.method === 0) return slice;
    if (entry.method === 8) return inflateRawWithCap(slice, MAX_FILE_BYTES);
    return null;
  }

  function safeFence(content) {
    return content.includes('```') ? '````' : '```';
  }

  async function unpackGithubZipToMarkdown(zipBytes, { owner, repo, branch = '' }) {
    if (!(zipBytes instanceof Uint8Array) || zipBytes.byteLength === 0) {
      throw new Error('Empty ZIP archive');
    }
    if (zipBytes.byteLength > MAX_ZIP_BYTES) {
      throw new Error('Repository archive exceeds 10 MB safety limit');
    }

    const view = new DataView(zipBytes.buffer, zipBytes.byteOffset, zipBytes.byteLength);
    const rawEntries = parseCentralDirectory(zipBytes);
    const decoder = new TextDecoder('utf-8');

    let detectedSha = '';
    const files = [];
    let skippedCount = 0;
    let totalBytes = 0;

    for (const entry of rawEntries) {
      const slashIdx = entry.rawName.indexOf('/');
      if (slashIdx > 0 && !detectedSha) {
        const prefix = entry.rawName.slice(0, slashIdx);
        const shaMatch = prefix.match(/-([0-9a-f]{7,40})$/i);
        if (shaMatch) detectedSha = shaMatch[1];
      }
      const relPath = slashIdx >= 0 ? entry.rawName.slice(slashIdx + 1) : entry.rawName;
      if (!relPath || relPath.endsWith('/')) continue;

      if (shouldSkipPath(relPath) || entry.uncompSize > MAX_FILE_BYTES) {
        skippedCount += 1;
        continue;
      }
      if (totalBytes + entry.uncompSize > MAX_TOTAL_TEXT_BYTES) {
        skippedCount += 1;
        continue;
      }

      let plainBytes;
      try {
        plainBytes = await extractEntryBytes(zipBytes, view, entry);
      } catch {
        skippedCount += 1;
        continue;
      }
      if (!plainBytes || containsNullByte(plainBytes)) {
        skippedCount += 1;
        continue;
      }

      const text = decoder.decode(plainBytes).replace(/\r\n/g, '\n');
      totalBytes += plainBytes.byteLength;
      files.push({ path: relPath, text });
    }

    files.sort((a, b) => a.path.localeCompare(b.path));

    const shortSha = detectedSha ? detectedSha.slice(0, 7) : 'latest';
    const branchLabel = branch || 'default';
    const header = [
      `# Repository Snapshot: ${owner}/${repo}`,
      '',
      `- **Repository**: https://github.com/${owner}/${repo}`,
      `- **Branch**: ${branchLabel}`,
      detectedSha ? `- **Commit**: ${detectedSha}` : null,
      `- **Files included**: ${files.length} text files (${skippedCount} binary/ignored skipped)`,
      '',
      '## File Tree',
      ...files.map((f) => `- \`${f.path}\``),
      '',
      '---',
      '',
    ].filter((line) => line !== null);

    const sections = [];
    for (const file of files) {
      const fence = safeFence(file.text);
      const lang = langForPath(file.path);
      sections.push(`### File: ${file.path}\n${fence}${lang}\n${file.text.trimEnd()}\n${fence}`);
    }

    const markdown = `${header.join('\n')}${sections.join('\n\n')}\n`;
    const cleanRepo = String(repo || 'repo').replace(/[^a-zA-Z0-9._-]+/g, '-');
    const cleanBranch = branch ? `-${branch.replace(/[^a-zA-Z0-9._-]+/g, '-')}` : '';
    const filename = `${cleanRepo}${cleanBranch}-${shortSha}.md`;

    return {
      filename,
      markdown,
      fileCount: files.length,
      skippedCount,
      sha: detectedSha,
      byteLength: new TextEncoder().encode(markdown).length,
    };
  }

  root.bgZip = {
    MAX_ZIP_BYTES,
    unpackGithubZipToMarkdown,
  };
})();
