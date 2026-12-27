import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { projects, url } from "../src/projects.js";

const read = (path) => readFileSync("dist" + path, "utf8");
const urls = [...read("/sitemap.xml").matchAll(/<loc>(.*?)<\/loc>/g)].map(
  (m) => new URL(m[1]),
);
const paths = [
  "/",
  "/work/",
  "/open-source/",
  "/experience/",
  ...projects.map(url),
];
assert.deepEqual(urls.map((u) => u.pathname).sort(), paths.sort());
const titles = new Set();
for (const u of urls) {
  const html = read(u.pathname + "index.html");
  assert.ok(html.includes('rel="canonical" href="' + u.href + '"'), u.href);
  assert.equal(html.match(/<h1\b/g)?.length, 1, u.href);
  assert.match(html, /name="description" content="[^"]+"/);
  titles.add(html.match(/<title>(.+?)<\/title>/)[1]);
  JSON.parse(html.match(/application\/ld\+json">(.+?)<\/script>/)[1]);
  for (const [, ref] of html.matchAll(/(?:href|src)="([/#][^"]*)"/g)) {
    const { pathname, hash } = new URL(ref, u);
    const path = pathname.endsWith("/") ? pathname + "index.html" : pathname;
    assert.ok(existsSync("dist" + path), path);
    if (hash) assert.ok(read(path).includes('id="' + hash.slice(1) + '"'), ref);
  }
}
assert.equal(titles.size, paths.length);
assert.match(read("/404.html"), /noindex/);
console.log(
  "Checked metadata, local links and fragments on",
  paths.length,
  "routes",
);
