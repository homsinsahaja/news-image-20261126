import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Entry program for the make.fun bounty "Sum up 26 November's world news in
// one image" (news-image-20261126). The entry is a single infographic image,
// entry.png, held in this repository. This program copies it to the sandbox
// output directory, then reads the destination back and checks it byte for
// byte against the source, exiting non-zero if they differ. Standard library
// only, no network, deterministic: a plain file copy always writes the same
// bytes.

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, 'entry.png');

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });

const dest = join(outDir, 'entry.png');
copyFileSync(source, dest);

// Verify the copy: read the destination back and compare it byte for byte
// with the source, so a truncated or corrupted write is caught here instead
// of being graded downstream.
const written = readFileSync(dest);
const expected = readFileSync(source);
if (!written.equals(expected)) {
  console.error(`Verification failed: ${dest} does not match ${source}`);
  process.exit(1);
}
console.log(`Wrote ${dest}`);
console.log(`Verified ${dest} (${written.length} bytes, identical to source)`);
