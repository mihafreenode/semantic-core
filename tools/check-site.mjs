// Check the generated files, with case-sensitive paths even on Windows.
// The synthetic project prefix catches links that escape a Pages subdirectory.
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { join } from "node:path";
import { articles } from "../articles/index.mjs";

const site = new URL("../site/", import.meta.url);
const base = "https://example.invalid/semantic-core/";
const files = new Set(readdirSync(site, { recursive: true, withFileTypes: true })
  .filter(entry => entry.isFile())
  .map(entry => pathToFileURL(join(entry.parentPath, entry.name)).href.slice(site.href.length)));
const read = file => readFileSync(new URL(file, site), "utf8");
const home = read("index.html");
assert(home.includes("<h1>Notes on software assurance</h1>"));
assert.doesNotMatch(home, /<(?:iframe|script)\b/i);
assert.deepEqual([...home.matchAll(/<a class="feature" href="([^"]+)"/g)].map(m => m[1]),
  articles.map(article => article.href));
assert(home.includes('href="overview.html"'));
assert(read("overview.html").includes('href="overview.html">Overview</a>'));

let links = 0;
for (const file of files) {
  if (!file.endsWith(".html")) continue;
  const html = read(file);
  const page = new URL(file, base);
  if (file !== "index.html" && !file.startsWith("articles/")) {
    const nav = html.match(/<nav class="packnav"[^>]*>(.*?)<\/nav>/s)?.[1];
    assert(nav, file);
    for (const [label, target] of [["Home", "index.html"], ["Overview", "overview.html"]]) {
      const link = [...nav.matchAll(/href="([^"]+)">([^<]+)<\/a>/g)].find(m => m[2] === label);
      assert(link && new URL(link[1], page).href === base + target, file + " → " + label);
    }
  }
  // Inspect the generator's quoted links and image sources, skipping embedded data.
  for (const [, ref] of html.matchAll(/\b(?:href|src)="(?!data:|https?:|mailto:)([^"]*)"/gi)) {
    const url = new URL(ref, page);
    const target = url.href.split(/[?#]/)[0].slice(base.length);
    assert(ref && !ref.startsWith("/") && url.href.startsWith(base) && files.has(target),
      file + " → " + ref);
    if (url.hash) assert(read(target).includes('id="' + decodeURIComponent(url.hash.slice(1)) + '"'), ref);
    links++;
  }
}
console.log("site: verified", links, "local links and asset references");
