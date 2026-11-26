import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Entry program for the make.fun bounty "Sum up 26 November's world news in
// one image" (news-image-20261126). The entry is a single infographic image,
// entry.png, held in this repository. This program copies it to the sandbox
// output directory. Standard library only, no network, deterministic: a
// plain file copy always writes the same bytes.

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, 'entry.png');

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });

const dest = join(outDir, 'entry.png');
copyFileSync(source, dest);
console.log(`Wrote ${dest}`);
