import { teamAwards, mobilityAward } from "./src/awards.js";
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";
import { projects, filterProjects, featured } from "./src/projects.js";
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
    featured.map((p) => p.slug),
    ["wano256", "sauti-yo", "mwalimu"],
  );
  for (const slug of [
    ...featured.map((p) => p.slug),
    "open-source",
    "videx",
    "nyondo",
    ...Object.keys(films),
  ]) {
    assert.ok(films[slug].chapters.length);
    assert.ok(films[slug].seconds >= 15 && films[slug].seconds <= 30);
    for (const suffix of [".mp4", ".webp"])
      assert.ok(existsSync("public/media/" + slug + suffix));
  }
});
test("portrait sources and app icons are present", () => {
  for (const path of [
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
test("every film belongs to a published study or Open Data Ensemble", () => {
  for (const slug of Object.keys(films)) {
    assert.ok(
      slug === "open-source" || projects.some((p) => p.slug === slug),
      slug,
    );
  }
});
test("each archive category returns exactly its members", () => {
  for (const area of new Set(projects.flatMap((p) => p.areas))) {
    assert.deepEqual(
      filterProjects("", area),
      projects.filter((p) => p.areas.includes(area)),
    );
  }
});

test("film thumbnails are lightweight WebP files", () => {
  for (const key of Object.keys(films)) {
    const path = "public/media/" + key + "-thumb.webp";
    assert.ok(statSync(path).size < 30000, path);
    assert.equal(readFileSync(path).toString("ascii", 8, 12), "WEBP");
  }
});
test("delivery movies have a fast-start MP4 index", () => {
  for (const key of Object.keys(films)) {
    const movie = readFileSync("public/media/" + key + ".mp4");
    const index = movie.indexOf("moov");
    assert.ok(index > 0 && index < movie.indexOf("mdat"), key);
  }
});

test("six distinct team honours retain the confirmed placements", () => {
  assert.deepEqual(
    Object.fromEntries(teamAwards.map((a) => [a.slug, a.place])),
    {
      wano256: 1,
      amanicare: 1,
      "sauti-yo": 2,
      playconnect: 2,
      mwalimu: 3,
    },
  );
  assert.equal(teamAwards.length, 5);
  for (const award of teamAwards)
    assert(projects.some((p) => p.slug === award.slug));
  assert.equal(mobilityAward.place, 1);
  assert.equal(mobilityAward.name, "Transafe Move Ug");
});
