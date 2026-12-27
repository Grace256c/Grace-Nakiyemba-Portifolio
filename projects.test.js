import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { projects, filterProjects } from "./src/projects.js";
test("case studies have unique URLs and local product images", () => {
  assert.equal(new Set(projects.map((p) => p.slug)).size, projects.length);
  for (const p of projects) {
    assert.match(p.slug, /^[a-z0-9-]+$/);
    assert.ok(!p.image || existsSync("public/" + p.image + ".webp"));
    assert.ok(
      p.role && p.quality && p.design && (!p.image || p.alt) && p.status,
    );
    if (p.commit) assert.ok(p.repo && p.commit.length === 40);
  }
});
test("archive combines search and discipline", () => {
  assert.deepEqual(
    filterProjects("  faISS ", "AI").map((p) => p.slug),
    ["sauti-yo"],
  );
  assert.deepEqual(filterProjects("FAISS", "Web"), []);
  assert.deepEqual(filterProjects("no match", ""), []);
  assert.deepEqual(filterProjects("", ""), projects);
});
test("resume and brand assets remain available", () => {
  assert.ok(existsSync("public/Grace_Nakiyemba_Resume.pdf"));
  assert.ok(existsSync("public/favicon.ico"));
});
import films from "./src/films.json" with { type: "json" };
test("featured order and playable assets", () => {
  assert.deepEqual(
    projects.slice(0, 5).map((p) => p.slug),
    ["sauti-yo", "wano256", "mwalimu", "netsage", "amanicare"],
  );
  for (const slug of [
    ...projects.slice(0, 5).map((p) => p.slug),
    "open-source",
  ]) {
    assert.ok(films[slug].chapters.length);
    for (const suffix of [".mp4", "-preview.mp4", ".webp"])
      assert.ok(existsSync("public/media/" + slug + suffix));
  }
});
test("showreel, portrait sources and app icons are present", () => {
  for (const path of [
    "media/reel.mp4",
    "portrait.webp",
    "portrait-mid.webp",
    "portrait-small.webp",
    "studio-small.webp",
    "studio.webp",
    "site.webmanifest",
    ...[16, 32, 48, 96, 180, 192, 512].map((n) => "icons/" + n + ".png"),
  ])
    assert.ok(existsSync("public/" + path));
});
