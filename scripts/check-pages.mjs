import { awardFor } from "../src/awards.js";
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
  assert.ok(html.includes('property="og:url" content="' + u.href + '"'));
  const preview = new URL(
    html.match(/property="og:image" content="([^"]+)"/)[1],
  );
  assert.ok(existsSync("dist" + preview.pathname));
  const mainNav = html.match(/<nav[^>]*id="links"[^>]*>(.*?)<\/nav>/)[1];
  assert.equal(mainNav.match(/aria-current/g)?.length, 1);
  const destination = u.pathname.startsWith("/work/") ? "/work/" : u.pathname;
  assert.ok(
    mainNav
      .match(/<a [^>]*aria-current[^>]*>/)[0]
      .includes('href="' + destination + '"'),
  );
  titles.add(html.match(/<title>(.+?)<\/title>/)[1]);
  const players = html.match(/<video\b[^>]*>/g) ?? [];
  assert.equal(players.length, html.match(/<dialog\b/g)?.length ?? 0, u.href);
  if (u.pathname === "/") {
    assert.equal(players.length, 3);
    assert.match(html, /<h2>Featured Projects<\/h2>/);
    assert.deepEqual(
      Array.from(
        html.matchAll(/aria-label="Watch ([^"]+) demo,/g),
        (m) => m[1],
      ),
      ["WANO256", "Sauti Yo", "Mwalimu"],
    );
  }
  if (u.pathname === "/experience/") {
    for (const id of [
      "engineering",
      "leadership",
      "awards",
      "education",
      "additional",
    ]) {
      assert(html.includes('href="#' + id + '"'));
      assert(html.includes('<section id="' + id + '"'));
    }
    assert(html.includes("21 May – 21 June 2026"));
    assert(html.includes("BSV Basics"));
    assert(html.includes("Community Council member"));
    assert(html.includes("Uganda National Examinations Board"));
    assert.equal(html.match(/class="honour"/g)?.length, 6);
    assert(html.includes("Transafe Move Ug"));
    assert(!html.includes("cybersecurity prototype"));
    const sections = Array.from(
      html.split("</main>")[0].matchAll(/<h2>(.*?)<\/h2>/g),
      (m) => m[1].replaceAll("&amp;", "&"),
    );
    assert.deepEqual(sections, [
      "Engineering & Professional Experience",
      "Leadership & Community",
      "Awards & Recognition",
      "Education & Credentials",
      "Additional Professional Experience",
    ]);
  }
  for (const player of players) {
    assert.match(player, /preload="none"/);
    assert.match(player, / controls/);
    assert.doesNotMatch(player, / (src=|autoplay)/i);
  }
  const schema = JSON.parse(
    html.match(/application\/ld\+json">(.+?)<\/script>/)[1],
  );
  for (const tag of [
    "twitter:title",
    "twitter:description",
    "twitter:image",
    "twitter:image:alt",
  ]) {
    assert(html.includes('name="' + tag + '" content="'), tag);
  }
  assert(html.includes('property="og:image:alt" content="'));
  if (u.pathname === "/") {
    assert.equal(schema["@type"], "ProfilePage");
    assert.equal(schema.mainEntity["@type"], "Person");
    assert(html.includes('id="skills"'));
    assert.equal(html.match(/<details><summary><strong>/g)?.length, 6);
  }
  if (u.pathname === "/work/") {
    assert.equal(schema.mainEntity["@type"], "ItemList");
    assert.deepEqual(
      schema.mainEntity.itemListElement.map(
        (item) => new URL(item.url).pathname,
      ),
      projects.map(url),
    );
  }
  const project = projects.find((p) => url(p) === u.pathname);
  if (project) {
    assert.equal(schema.mainEntity.award, awardFor(project.slug));
    if (schema.mainEntity.award) assert(html.includes("Team recognition"));
  }
  if (schema.video) {
    assert.equal(players.length, 1);
    assert.ok(existsSync("dist" + new URL(schema.video.contentUrl).pathname));
    assert.ok(existsSync("dist" + new URL(schema.video.thumbnailUrl).pathname));
  }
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
