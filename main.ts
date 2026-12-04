// Boost make.fun's newest posts on X — entry program (Node 22, standard library only).
//
// The entry itself is the posts on X: up to 4 quote posts (or direct replies), each
// tied to a different post of make.fun's pool (@makefunai, from floor post
// https://x.com/makefunai/status/2127714998575321542 on), each carrying make.fun or
// @makefunai plus one of the entrant's play codes, and a like on each pool post from
// the same X account. Their addresses are handed in as POSTS.json at this repo's root.
//
// All this program has to do is copy POSTS.json from the repository to /output and
// exit 0. Nothing it writes is scored: the house reads POSTS.json from the
// repository and each post's reposts, quotes and likes from X itself. The program
// still validates the list before copying, so a malformed POSTS.json fails loudly
// here instead of silently passing a bad list to the gate:
//
//   - POSTS.json must be {"posts": [...]} with 1 to 4 entries
//   - every entry must look like an X post address:
//     https://x.com/<handle>/status/<id> (twitter.com, www./mobile. and
//     /i/web/status/<id> forms are read the same way)
//   - the same post named twice is read once by the house, so duplicates are an error
//
// Run it outside the grader's container with:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// One X post address: host x.com or twitter.com (optional www./mobile. prefix),
// /<handle>/status/<digits> or /i/web/status/<digits>, query/fragment ignored.
const POST_URL =
  /^https?:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/(?:i\/web\/status\/(\d+)|[^/\s]+\/status\/(\d+))(?:[?#].*)?$/;

function fail(message: string): never {
  console.error(`POSTS.json invalid: ${message}`);
  process.exit(1);
}

function postId(url: string): string {
  const match = POST_URL.exec(url);
  if (match === null) {
    fail(`not an X post address: ${url}`);
  }
  return (match[1] ?? match[2]) as string;
}

const sourcePath = join(BOT_DIR, 'POSTS.json');
let raw: string;
try {
  raw = readFileSync(sourcePath, 'utf8');
} catch (err) {
  fail(`could not be read from ${sourcePath}: ${(err as Error).message}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw as string);
} catch (err) {
  fail(`not valid JSON: ${(err as Error).message}`);
}

if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
  fail('top level must be an object {"posts": [...]}');
}
const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts)) {
  fail('"posts" must be an array of X post addresses');
}
if (posts.length < 1 || posts.length > 4) {
  fail(`"posts" must name 1 to 4 posts, got ${posts.length}`);
}

const seen = new Set<string>();
for (const entry of posts) {
  if (typeof entry !== 'string' || entry.length === 0) {
    fail('every post must be a non-empty string address');
  }
  const id = postId(entry);
  if (seen.has(id)) {
    fail(`post ${id} is named twice`);
  }
  seen.add(id);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  // Copy the exact bytes validated above, so both grader runs write identical output.
  writeFileSync(join(OUTPUT_DIR, 'POSTS.json'), raw as string, 'utf8');
} catch (err) {
  console.error(`POSTS.json could not be written to ${OUTPUT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

console.log(`POSTS.json: ${posts.length} post(s) validated and copied to ${OUTPUT_DIR}`);
