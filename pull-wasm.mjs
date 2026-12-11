import fs from 'node:fs/promises';
import path from 'node:path';

const CONFIG_PATH = path.resolve('./client/config.js');
const DEST_PATH = path.resolve('./client/game.wasm');

const configCode = await fs.readFile(CONFIG_PATH, 'utf-8');
const cdnMatch = configCode.match(/\bconst\s+CDN\s*=\s*["'`]([^"'`]+)["'`]/);
const buildMatch = configCode.match(/\bconst\s+BUILD\s*=\s*["'`]?([^"'`;\s]+)["'`]?/);

if (!cdnMatch || !buildMatch) {
  throw new Error('Could not find const CDN or const BUILD in config.js');
}

const wasmUrl = `${cdnMatch[1]}build_${buildMatch[1]}.wasm.wasm`;
console.log(`Fetching WASM from ${wasmUrl}...`);

const response = await fetch(wasmUrl, {
  headers: {
    'User-Agent': 'Mozilla/5.0',
    'Referer': 'https://diep.io'
  }
});

if (!response.ok) {
  throw new Error(`Failed to fetch WASM: ${response.status} ${response.statusText}`);
}

const buffer = Buffer.from(await response.arrayBuffer());
if (buffer.length < 4 || buffer.readUInt32LE(0) !== 0x6d736100) {
  throw new Error(`Downloaded file is not valid WASM (${buffer.length} bytes)`);
}

await fs.mkdir(path.dirname(DEST_PATH), { recursive: true });
await fs.writeFile(DEST_PATH, buffer);
console.log(`Overwrote ${DEST_PATH}`);
