import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { projects, filterProjects } from "./src/projects.js";
test("case studies have unique URLs and local product images", () => {
  assert.equal(new Set(projects.map((p) => p.slug)).size, projects.length);
  for (const p of projects) {
    assert.match(p.slug, /^[a-z0-9-]+$/);
    assert.ok(existsSync("public/" + p.image + ".webp"));
    assert.ok(p.role && p.quality && p.design && p.alt && p.status);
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
  assert.ok(existsSync("public/mark.svg"));
});
