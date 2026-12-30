// Optional browser checks against a locally served production build. See README.
const { chromium, firefox } = require("playwright"),
  { AxeBuilder } = require("@axe-core/playwright"),
  assert = require("node:assert/strict"),
  films = require(process.cwd() + "/src/films.json");
(async () => {
  const chrome = process.argv[2] === "chrome",
    b = await (chrome
      ? chromium.launch({ executablePath: "/usr/bin/google-chrome" })
      : firefox.launch());
  const ctx = await b.newContext({
      reducedMotion: "reduce",
      viewport: { width: 375, height: 850 },
    }),
    p = await ctx.newPage(),
    base = "http://127.0.0.1:4357";
  p.setDefaultTimeout(7000);
  const errorsSeen = [];
  p.on("pageerror", (e) => errorsSeen.push(e.message));
  await p.goto(base + "/");
  await p.focus(".toggle");
  await p.keyboard.press("Enter");
  assert.deepEqual(await p.locator("#links a").allTextContents(), [
    "Home",
    "About",
    "Projects",
    "Experience",
    "Open Source",
    "Contact",
  ]);
  await p.keyboard.press("Tab");
  assert.equal(
    await p.evaluate(() => document.activeElement.textContent),
    "Home",
  );
  await p.keyboard.press("Escape");
  assert.equal(await p.getAttribute(".toggle", "aria-expanded"), "false");
  const trigger = p.locator('footer button[aria-controls="message"]');
  assert.deepEqual(
    await p
      .locator("footer .wrap > div")
      .evaluateAll((nodes) => nodes.map((node) => node.className)),
    ["invitation", "closing", "signature"],
  );
  assert.deepEqual(
    await p
      .locator(".closing .connect a")
      .evaluateAll((links) => links.map((link) => link.textContent.trim())),
    ["LinkedIn", "GitHub", "Email"],
  );
  await trigger.focus();
  await p.keyboard.press("Enter");
  assert.equal(await trigger.getAttribute("aria-expanded"), "true");
  assert(await p.locator("#message").isVisible());
  assert(
    await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
  );
  await p.click("footer form button");
  assert(await p.evaluate(() => document.activeElement.name === "name"));
  await p.fill("footer [name=name]", "Preview");
  await p.fill("footer [name=email]", "test@example.org");
  await p.fill("footer textarea", "Preview");
  await p.click("footer form button");
  await p.waitForSelector("text=Local preview only");
  await trigger.click();
  assert(await p.locator("#message").isHidden());
  await p.goto(base + "/experience/");
  assert.equal(
    await p.locator("main section:visible").getAttribute("id"),
    "engineering",
  );
  assert(
    await p.locator(".careerIntro img").evaluate((img) => img.naturalWidth > 0),
  );
  assert.equal(
    await p.locator(".contribution a").getAttribute("href"),
    "/open-source/",
  );
  assert.equal(await p.locator(".capabilities h4:visible").count(), 6);
  assert.equal(await p.locator(".capabilities p:visible").count(), 6);
  assert.equal(await p.locator("#engineering .record").count(), 3);
  for (const id of [
    "education",
    "leadership",
    "awards",
    "additional",
    "engineering",
  ]) {
    const link = p.locator('.categories a[href="#' + id + '"]');
    await link.focus();
    await p.keyboard.press("Enter");
    await p.waitForFunction(
      (key) =>
        document.querySelector(".categories [aria-current]")?.hash ===
        "#" + key,
      id,
    );
    if (id === "awards") {
      assert.equal(await p.locator(".honour:visible").count(), 6);
      assert.equal(await p.locator(".honour a[href^='/work/']").count(), 5);
    }
    assert.equal(await p.locator(".categories [aria-current]").count(), 1);
    assert.equal(
      await p.locator("main section:visible").getAttribute("id"),
      id,
    );
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
  }
  await p.getByText("Blockchain & Web3", { exact: true }).click();
  assert(
    await p.getByText("Blockchain credentials", { exact: true }).isVisible(),
  );
  await p.getByText("Blockchain credentials", { exact: true }).click();
  await p.waitForSelector("#education:visible");
  await p.goBack();
  await p.waitForSelector("#engineering:visible");
  await p.goto(base + "/#skills");
  const summaries = p.locator("#skills summary");
  assert.equal(await summaries.count(), 6);
  for (const summary of await summaries.all()) {
    await summary.focus();
    await p.keyboard.press("Enter");
    assert.equal(await p.locator("#skills details[open] a:visible").count(), 1);
    await p.keyboard.press("Space");
  }
  await p.goto(base + "/experience/#leadership");
  await p.waitForSelector("#leadership:visible");
  await p.goto(base + "/work/");
  await p.fill("input[type=search]", "xyz");
  assert.equal(await p.locator("article").count(), 0);
  await p.click("button[type=reset]");
  assert.equal(await p.locator("article").count(), 16);
  await p.selectOption("select", "AI");
  await p.fill("input[type=search]", "FAISS");
  assert.equal(await p.locator("article").count(), 1);
  console.log("menu, contact and filtering ok");
  for (const [i, k] of [
    "home",
    "home",
    "home",
    ...Object.keys(films),
  ].entries()) {
    const w = [1440, 768, 375][i % 3];
    await p.setViewportSize({ width: w, height: 850 });
    await p.goto(
      base +
        (k === "home"
          ? "/"
          : k === "open-source"
            ? "/open-source/"
            : "/work/" + k + "/"),
    );
    await p.waitForSelector(".film");
    const button = p.locator(".film").first();
    await button.evaluate((e) => e.scrollIntoView({ block: "center" }));
    assert.match(
      await button.getAttribute("aria-label"),
      /^Watch .+ demo, [0-9]+ seconds$/,
    );
    await button.focus();
    await p.waitForTimeout(100);
    const y = await p.evaluate(() => scrollY);
    assert.equal(
      await p.evaluate(
        () =>
          performance
            .getEntriesByType("resource")
            .filter((e) => e.name.endsWith(".mp4")).length,
      ),
      0,
    );
    await p.keyboard.press("Enter");
    await p.waitForFunction(
      () => document.querySelector("dialog[open] video")?.currentTime > 0.18,
    );
    let v = p.locator("dialog[open] video");
    assert(
      await v.evaluate(
        (e, d) =>
          e.controls &&
          e.duration === d &&
          e.videoWidth === 1920 &&
          e === document.activeElement,
        films[k === "home" ? "wano256" : k].seconds,
      ),
    );
    await p.keyboard.press("Space");
    await p.waitForTimeout(150);
    assert(await v.evaluate((e) => e.paused));
    await v.evaluate((e) => {
      e.muted = true;
      e.volume = 0.35;
      e.currentTime = 10;
    });
    assert(
      await v.evaluate((e) => e.muted && Math.abs(e.volume - 0.35) < 0.01),
    );
    if (chrome && k === "home") {
      await p.waitForFunction(() => {
        const v = document.querySelector("dialog[open] video");
        return !v.seeking && v.readyState >= 2;
      });
      let errors = (await new AxeBuilder({ page: p }).analyze()).violations;
      assert.deepEqual(
        errors.map((e) => [e.id, e.nodes[0].target]),
        [],
      );
      if (i === 0) {
        await v.dblclick();
        await p.waitForTimeout(450);
        assert(await p.evaluate(() => !!document.fullscreenElement));
        await p.evaluate(
          () => document.fullscreenElement && document.exitFullscreen(),
        );
      }
    }
    if (i % 2 === 0) await p.keyboard.press("Escape");
    else await p.click("dialog[open] button");
    await p.waitForFunction(
      () =>
        !document.querySelector("dialog[open]") &&
        [...document.querySelectorAll("video")].every(
          (e) => e.paused && !e.hasAttribute("src"),
        ),
    );
    assert(await button.evaluate((e) => document.activeElement === e));
    assert(Math.abs((await p.evaluate(() => scrollY)) - y) < 2);
    console.log(k, "ok");
  }
  await p.goto(base + "/");
  await p.route("**/media/*mp4", (r) => r.abort(), { times: 1 });
  await p.locator(".film").first().click();
  await p.waitForSelector("[role=alert]");
  await p.click("[role=alert] button");
  await p.waitForFunction(
    () => document.querySelector("dialog[open] video")?.currentTime > 0.25,
  );
  console.log("retry ok");
  assert.deepEqual(errorsSeen, []);
  await b.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
