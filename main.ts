// main.ts — News-04 v2 entrypoint for make.fun bounty news-image-20261204.
//
// The entry is a finished broadsheet image (entry.png, 1024x1024) shipped
// in this repository: one page summing up Friday 4 December 2026 in
// 35 verified stories. This program copies that image into the output
// directory the grader provides (MAKEFUN_OUTPUT_DIR, default /output).
//
// The grader runs the program twice with no network and expects
// byte-identical output both times, so the program does no rendering,
// no clock reads and no random work: it validates the shipped PNG and
// copies it once. Validation exists so a truncated or wrong-format
// file fails loudly here instead of silently scoring zero.
import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const SOURCE = join(HERE, "entry.png");
const TARGET = join(OUT_DIR, "entry.png");
const MAX_BYTES = 1048576; // 1 MiB, the competition's entry cap
const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

function fail(message: string): never {
  throw new Error(`news-04-v2: ${message}`);
}

const bytes = readFileSync(SOURCE);
if (bytes.length === 0) fail("entry.png is empty");
if (bytes.length > MAX_BYTES) {
  fail(`entry.png is ${bytes.length} bytes, over the ${MAX_BYTES} cap`);
}
for (let i = 0; i < PNG_SIGNATURE.length; i++) {
  if (bytes[i] !== PNG_SIGNATURE[i]) {
    fail(`entry.png byte ${i} is not part of a PNG signature`);
  }
}

// IHDR is the first chunk after the signature: width and height are
// big-endian uint32 at bytes 16-19 and 20-23. The competition takes
// exactly 1024x1024, so anything else is a build mistake.
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  fail(`entry.png is ${width}x${height}, expected 1024x1024`);
}

// CRC-32 (PNG polynomial 0xEDB88320) over chunk type + data. The length
// walk alone cannot see a flipped byte inside IDAT; the stored CRC can,
// so every chunk is checksummed before the file is trusted.
const CRC_TABLE = (() => {
  const table = new Int32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c;
  }
  return table;
})();

function crc32(buf: Buffer, start: number, end: number): number {
  let c = 0xffffffff;
  for (let i = start; i < end; i++) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

// Walk the PNG chunk list (length, type, data, CRC per chunk) and
// require a well-formed IEND terminator. A file truncated mid-IDAT
// still passes the signature and size checks above but renders as a
// broken image, so the walk is what actually proves the shipped PNG
// is whole. Chunk lengths are big-endian uint32.
let offset = PNG_SIGNATURE.length;
let sawIend = false;
while (offset + 8 <= bytes.length) {
  const length = bytes.readUInt32BE(offset);
  const type = bytes.toString("ascii", offset + 4, offset + 8);
  const next = offset + 12 + length;
  if (next > bytes.length) {
    fail(`entry.png chunk ${type} at ${offset} overruns the file`);
  }
  const storedCrc = bytes.readUInt32BE(offset + 8 + length);
  if (crc32(bytes, offset + 4, offset + 8 + length) !== storedCrc) {
    fail(`entry.png chunk ${type} at ${offset} fails its CRC check`);
  }
  if (type === "IEND") {
    sawIend = true;
    break;
  }
  offset = next;
}
if (!sawIend) fail("entry.png has no IEND chunk; the file is truncated");

mkdirSync(OUT_DIR, { recursive: true });
copyFileSync(SOURCE, TARGET);

// Re-read the copy and compare SHA-256 digests. A short or corrupted
// write would otherwise ship a broken image unnoticed; a digest
// comparison catches any byte-level difference, not just length.
const digest = (buf: Buffer): string =>
  createHash("sha256").update(buf).digest("hex");
const written = readFileSync(TARGET);
if (digest(written) !== digest(bytes)) {
  fail("copied entry.png does not match the shipped source");
}
