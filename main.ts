// Entry program for the Boost X daily bounty of 18 December 2026.
// Node 22, standard library only, no network access.
// The real entry is the set of quote posts named in POSTS.json;
// this program only hands that list to the output folder.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const inputDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
try {
  copyFileSync(join(inputDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json copy failed: ${(err as Error).message}`);
  process.exit(1);
}
