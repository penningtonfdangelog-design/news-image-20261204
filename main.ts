// main.ts — entry point for the "Sum up 4 December's world news in one image"
// make.fun bounty (news-image-20261204).
//
// Copies news.jpg (the 1024x1024 newspaper front page) to the output
// directory as entry.png, verifying the JPEG is complete and that the
// copied file is byte-identical to the source.
//
// Usage:
//   node main.ts
//   MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Node 22+, standard library only.

import { chmodSync, copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve the source image relative to this script's own location, not
// process.cwd(): the grader runs `node /bot/main.ts` from a different
// working directory (e.g. `/`), so a bare relative path would not resolve.
const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const SOURCE_FILE = join(SCRIPT_DIR, "news.jpg");
const OUTPUT_FILE = "entry.png";

// The competition requires the submitted image to be at most 1 MiB.
const MAX_IMAGE_BYTES = 1_048_576;

// JPEG markers: SOI (start of image) at the very start, EOI (end of image)
// at the very end. A file missing the EOI marker is truncated.
const JPEG_SOI = 0xffd8;
const JPEG_EOI = 0xffd9;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outputPath = join(outputDir, OUTPUT_FILE);

  if (!existsSync(SOURCE_FILE)) {
    fail(`source file not found: ${SOURCE_FILE}`);
  }

  const source = readFileSync(SOURCE_FILE);

  if (source.length < 4) {
    fail(`source file too small to be a JPEG (${source.length} bytes)`);
  }
  if (source.readUInt16BE(0) !== JPEG_SOI) {
    fail("source is not a JPEG (missing SOI marker 0xFFD8)");
  }
  if (source.readUInt16BE(source.length - 2) !== JPEG_EOI) {
    fail("source JPEG is truncated (missing EOI marker 0xFFD9)");
  }
  if (source.length > MAX_IMAGE_BYTES) {
    fail(
      `source image is ${source.length} bytes, over the 1 MiB limit (${MAX_IMAGE_BYTES} bytes)`,
    );
  }

  mkdirSync(outputDir, { recursive: true });
  copyFileSync(SOURCE_FILE, outputPath);
  // Make the output readable by any user (0644), as the grader runs as a
  // different user and must be able to read the entry.
  chmodSync(outputPath, 0o644);

  const copied = readFileSync(outputPath);
  if (!copied.equals(source)) {
    fail("output differs from source: byte-identical copy check failed");
  }

  console.log(
    `wrote ${outputPath} (${copied.length} bytes, byte-identical to ${SOURCE_FILE})`,
  );
}

main();
