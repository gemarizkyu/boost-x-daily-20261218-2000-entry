// Entry program for the Boost X daily bounty of 18 December 2026.
// Node 22, standard library only, no network access.
// The real entry is the set of quote posts named in POSTS.json;
// this program only hands that list to the output folder.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const inputDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Fail loudly before copying if the post list is not the shape the
// bounty reads: an object whose posts array holds 1 to 4 X post URLs.
const parsed: unknown = JSON.parse(
  readFileSync(join(inputDir, 'POSTS.json'), 'utf8'),
);
const posts = (parsed as { posts?: unknown }).posts;
if (
  !Array.isArray(posts) ||
  posts.length < 1 ||
  posts.length > 4 ||
  posts.some(
    (p) => typeof p !== 'string' || !/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(p),
  )
) {
  console.error('POSTS.json must list 1 to 4 https://x.com/<handle>/status/<id> URLs');
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
try {
  copyFileSync(join(inputDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json copy failed: ${(err as Error).message}`);
  process.exit(1);
}
