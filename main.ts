import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const raw = readFileSync(join(botDir, "POSTS.json"), "utf8");
const data: unknown = JSON.parse(raw);

if (
  typeof data !== "object" ||
  data === null ||
  !Array.isArray((data as { posts?: unknown }).posts)
) {
  console.error("POSTS.json must be the list form: { \"posts\": [...] }");
  process.exit(1);
}

const posts = (data as { posts: unknown[] }).posts;
if (posts.length < 1 || posts.length > 4) {
  console.error(`POSTS.json must list 1-4 posts, found ${posts.length}`);
  process.exit(1);
}
const seen = new Set<string>();
for (const post of posts) {
  const match =
    typeof post === "string"
      ? /^https:\/\/x\.com\/([A-Za-z0-9_]{1,15})\/status\/(\d+)$/.exec(post)
      : null;
  if (match === null) {
    console.error(
      `not a post address (want https://x.com/<handle>/status/<id>): ${String(post)}`,
    );
    process.exit(1);
  }
  if (seen.has(post as string)) {
    console.error(`duplicate post in POSTS.json: ${post as string}`);
    process.exit(1);
  }
  seen.add(post as string);
  console.log(`ok: @${match[1]} status ${match[2]}`);
}

mkdirSync(outDir, { recursive: true });
const out = JSON.stringify({ posts }, null, 2) + "\n";
writeFileSync(join(outDir, "POSTS.json"), out);
console.log(`wrote ${posts.length} posts to ${join(outDir, "POSTS.json")}`);
