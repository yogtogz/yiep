import fs from 'node:fs/promises';
import path from 'node:path';

const CLIENT_JS_PATH = path.resolve('./client/config.js');
const DEST_PATH = path.resolve('./dist/client/game.wasm');

const clientCode = await fs.readFile(CLIENT_JS_PATH, 'utf-8');

const cdnMatch = clientCode.match(/\bconst\s+CDN\s*=\s*["'`]([^"'`]+)["'`]/);
const buildMatch = clientCode.match(/\bconst\s+BUILD\s*=\s*["'`]?([^"'`;\s]+)["'`]?/);

if (!cdnMatch || !buildMatch) {
  throw new Error(
    `Could not find const CDN (${cdnMatch?.[1]}) or const BUILD (${buildMatch?.[1]}) in ${CLIENT_JS_PATH}`
  );
}

const CDN = cdnMatch[1];
const BUILD = buildMatch[1];
const wasmUrl = `${CDN}build_${BUILD}.wasm.wasm`;

console.log(`Fetching WASM from ${wasmUrl}...`);

const response = await fetch(wasmUrl);
if (!response.ok) {
  throw new Error(`Failed to fetch WASM: ${response.status} ${response.statusText}`);
}

await fs.mkdir(path.dirname(DEST_PATH), { recursive: true });
await fs.writeFile(DEST_PATH, Buffer.from(await response.arrayBuffer()));

console.log(`Saved to ${DEST_PATH}`);
