// main.ts — Cutest Kitten Picture Showdown entry.
// Finisher revision (2 Dec 2026): added empty-file guard — a 0-byte
// entry.png must fail loudly instead of copying an empty entry to /output.
//
// Reads the winning kitten picture (entry.png, shipped in this repo) and
// writes it to $MAKEFUN_OUTPUT_DIR/entry.png (default /output), after
// validating it against the sealed gate: a whole PNG, at most 1 MiB
// (1,048,576 bytes) and at most 1024x1024 pixels.
//
// Run with Node 22: `node main.ts` (Node 22.6+ strips types natively).

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1_048_576;
const MAX_DIMENSION = 1024;

// The PNG signature (8 bytes) followed by the IHDR chunk: width and height
// are big-endian uint32s at offsets 16 and 20.
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

function readPngDimensions(path: string): { width: number; height: number } {
  const bytes = readFileSync(path);
  if (bytes.length < 24 || !bytes.subarray(0, 8).equals(PNG_SIGNATURE)) {
    throw new Error(`not a PNG file: ${path}`);
  }
  return {
    width: bytes.readUInt32BE(16),
    height: bytes.readUInt32BE(20),
  };
}

function main(): void {
  const here = dirname(fileURLToPath(import.meta.url));
  const source = join(here, "entry.png");

  if (!existsSync(source)) {
    throw new Error(`missing source image: ${source}`);
  }

  const size = statSync(source).size;
  if (size === 0) {
    throw new Error(`entry.png is empty (0 bytes): ${source}`);
  }
  if (size > MAX_BYTES) {
    throw new Error(`entry.png is ${size} bytes, over the 1 MiB gate (${MAX_BYTES})`);
  }

  const { width, height } = readPngDimensions(source);
  if (width > MAX_DIMENSION || height > MAX_DIMENSION) {
    throw new Error(`entry.png is ${width}x${height}, over the 1024x1024 gate`);
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.png");
  copyFileSync(source, target);

  console.log(
    `wrote ${target} (${width}x${height} PNG, ${size} bytes) — cutest kitten, ready for the judge`,
  );
}

main();
