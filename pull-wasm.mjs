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

const response = await fetch(wasmUrl);
if (!response.ok) {
  throw new Error(`Failed to fetch WASM: ${response.status} ${response.statusText}`);
}

await fs.mkdir(path.dirname(DEST_PATH), { recursive: true });
await fs.writeFile(DEST_PATH, Buffer.from(await response.arrayBuffer()));
console.log(`Overwrote ${DEST_PATH}`);
