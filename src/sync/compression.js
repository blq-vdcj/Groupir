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
