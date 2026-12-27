// Attach after fixture sign-in. Record only the visible application viewport.
const fs = require("node:fs");
module.exports = async function capture(page, dir) {
  fs.mkdirSync(dir, { recursive: true });
  function pointer() {
    const dot = document.createElement("div");
    dot.style.cssText =
      "position:fixed;pointer-events:none;z-index:2147483647;filter:drop-shadow(0 2px 3px #0006);display:none";
    dot.innerHTML =
      '<svg width="25" height="31" viewBox="0 0 25 31"><path fill="#111" stroke="white" stroke-width="2" d="M2 2L22 16L13 17L18 27L13 29L8 19L2 25Z"/></svg>';
    document.documentElement.append(dot);
    addEventListener(
      "pointermove",
      (e) =>
        Object.assign(dot.style, {
          display: "block",
          left: e.clientX - 2 + "px",
          top: e.clientY - 2 + "px",
        }),
      true,
    );
    addEventListener(
      "pointerdown",
      () =>
        dot.animate(
          [{ transform: "scale(.72)" }, { transform: "scale(1)" }],
          220,
        ),
      true,
    );
  }
  await page.addInitScript(
    'document.addEventListener("DOMContentLoaded",' + pointer.toString() + ")",
  );
  await page.evaluate(pointer);
  const session = await page.context().newCDPSession(page),
    frames = [],
    events = [];
  session.on("Page.screencastFrame", ({ data, metadata, sessionId }) => {
    session.send("Page.screencastFrameAck", { sessionId }).catch(() => {});
    const file = "shot" + frames.length + ".jpg";
    fs.writeFileSync(dir + "/" + file, Buffer.from(data, "base64"));
    frames.push({ time: metadata.timestamp, file });
  });
  await session.send("Page.startScreencast", {
    format: "jpeg",
    quality: 94,
    everyNthFrame: 1,
  });
  const wait = (ms) => page.waitForTimeout(ms);
  let x = 610,
    y = 410;
  const log = (action) => events.push({ action, time: Date.now() / 1000 });
  async function move(target) {
    await target.waitFor({ state: "visible" });
    let b = await target.boundingBox();
    const h = page.viewportSize().height;
    if (b.y < 84 || b.y + b.height > h - 20) {
      await target.evaluate((e) =>
        e.scrollIntoView({ block: "center", behavior: "smooth" }),
      );
      await wait(930);
      b = await target.boundingBox();
    }
    const tx = b.x + b.width / 2,
      ty = b.y + b.height / 2;
    for (let i = 1; i <= 21; i++) {
      const u = (1 - Math.cos((Math.PI * i) / 21)) / 2;
      await page.mouse.move(
        x + (tx - x) * u,
        y + (ty - y) * u - 24 * Math.sin(Math.PI * u),
      );
      await wait(11);
    }
    x = tx;
    y = ty;
    await wait(160);
  }
  async function click(target) {
    target = target.first();
    await move(target);
    log("click " + target.toString());
    await target.click({ delay: 90, timeout: 3500 });
    await wait(850);
  }
  async function scroll(top) {
    log("scroll " + top);
    await page.evaluate((top) => scrollTo({ top, behavior: "smooth" }), top);
    await wait(1750);
  }
  async function finish() {
    await wait(1500);
    await session.send("Page.stopScreencast");
    const end = Date.now() / 1000;
    fs.writeFileSync(
      dir + "/take.json",
      JSON.stringify({ frames, events, end }),
    );
    console.log(dir, frames.length, Math.round(end - frames[0].time));
  }
  await page.mouse.move(x, y);
  await wait(850);
  return { click, move, scroll, finish, log };
};
