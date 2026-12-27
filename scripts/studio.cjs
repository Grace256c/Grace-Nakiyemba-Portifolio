// Offline production tool. Install @napi-rs/canvas 1.2.1 outside the web app.
const { createCanvas, loadImage, GlobalFonts } = require("@napi-rs/canvas");
const fs = require("node:fs"),
  { spawn } = require("node:child_process"),
  { once } = require("node:events");
GlobalFonts.registerFromPath("public/fonts/manrope.woff2", "Manrope");
const shots = {
  wano256: [
    "WANO256",
    "Local link to Uganda’s stories.",
    "#153c31",
    "#b5cba8",
    "2m",
    "0:Discover Uganda|1:Find Kasubi Tombs|qr:Reveal the story QR code|2:Visit the Kasubi Tombs|3:Read in Luganda|p:Heritage Passport and mobile story",
  ],
  "sauti-yo": [
    "Sauti Yo",
    "Know. Act. Be heard.",
    "#382615",
    "#e9c693",
    "0m",
    "0:Know your rights|1:Choose a situation|2:Describe a pay dispute|3:Review the next steps",
  ],
  mwalimu: [
    "Mwalimu",
    "Revise for your national exams — on any phone.",
    "#063c44",
    "#a9dcda",
    "0m",
    "0:Revision by level|1:Choose a subject|2:Find a past paper|3:Open the sample PDF|notes:Explore the topics",
  ],
  netsage: [
    "NetSage",
    "From telemetry to incident response",
    "#182554",
    "#acc2ee",
    "0m",
    "0:Monitor a simulated outage|1:Locate the shared fault|2:Compare network signals|3:Review incidents and alerts",
  ],
  amanicare: [
    "AmaniCare",
    "Health guidance for every woman",
    "#3d3021",
    "#f3d4bd",
    "0m",
    "0:Health information|1:Meet the assistant|2:See access options",
  ],
  "open-source": [
    "Open Data Ensemble",
    "Open source tools for data collection apps.",
    "#212f23",
    "#c3d9b8",
    "0m",
    "0:Community website|1:Collect in the field|2:Synchronise records|3:Explore the data",
  ],
  videx: [
    "Videx",
    "A video library in Django",
    "#421f2c",
    "#efbec3",
    "1m",
    "1:Browse the library|2:Prepare an upload|3:Play a sample clip",
  ],
  nyondo: [
    "Nyondo Hardware",
    "From stock levels to supplier records",
    "#1f2b47",
    "#c2ccde",
    "1",
    "0:Review the dashboard|1:Check stock levels|2:Inspect an item|3:Browse suppliers and low stock",
  ],
  nextchapter: [
    "NextChapter",
    "Learn • Progress • Succeed",
    "#233457",
    "#bacff4",
    "0m",
    "0:Learning beyond school|1:Explore the process|2:See who it supports and review privacy",
  ],
  tuviora: [
    "Tuviora",
    "Every event deserves to run beautifully.",
    "#3c293e",
    "#eac8bd",
    "0m",
    "0:Event platform overview|1:Browse event features|2:See event types",
  ],
  "sauti-yo-business": [
    "Sauti Yo Business",
    "Your business. Your rights.",
    "#423620",
    "#e8d6ac",
    "0m",
    "0:Small business support|1:Explore the workflow|2:View the reminder preview",
  ],
  playconnect: [
    "PlayConnect",
    "Every Athlete. Every Fan. Every Phone.",
    "#362912",
    "#ebb77d",
    "1m",
    "1:Discover the platform|2:Review platform features|1:Connect through sport",
  ],
};
const dir = "review.local/v51/",
  audio = "review.local/audio/",
  out = "public/media/";
const clamp = (x) => Math.max(0, Math.min(1, x)),
  ease = (x) => clamp(x) ** 2 * (3 - 2 * clamp(x));
function rect(g, x, y, w, h, r, color) {
  g.beginPath();
  g.roundRect(x, y, w, h, r);
  g.fillStyle = color;
  g.fill();
}
function metal(g, x, w) {
  const l = g.createLinearGradient(x, 0, x + w, 0);
  for (const [stop, tone] of [
    [0, "#454853"],
    [0.015, "#e3e5ea"],
    [0.04, "#878995"],
    [0.22, "#dce0e4"],
    [0.74, "#b9bdc3"],
    [0.955, "#7c7f86"],
    [0.987, "#e5e6e6"],
    [1, "#50545b"],
  ])
    l.addColorStop(stop, tone);
  return l;
}
function hardware(img, phone = false) {
  const w = img.width,
    h = img.height,
    m = phone ? 23 : 34,
    base = phone ? 0 : 194;
  const canvas = createCanvas(
      w + 2 * m + 2 * base,
      h + 2 * m + (phone ? 0 : 65),
    ),
    g = canvas.getContext("2d");
  const W = canvas.width,
    H = canvas.height,
    r = phone ? 91 : 48;
  rect(g, base, 0, w + 2 * m, h + 2 * m, r, metal(g, base, w + 2 * m));
  rect(g, base + 6, 6, w + 2 * m - 12, h + 2 * m - 12, r - 5, "#101114");
  g.save();
  rect(g, base + m, m, w, h, phone ? 70 : 15, "#fff");
  g.clip();
  g.drawImage(img, base + m, m);
  g.restore();
  if (!phone) {
    rect(g, W / 2 - 6, 12, 12, 12, 6, "#364050");
    rect(g, 20, H - 61, W - 40, 58, 29, "#555a61");
    rect(g, 0, H - 71, W, 46, 16, metal(g, 0, W));
    rect(g, W * 0.42, H - 70, W * 0.16, 19, 10, "#7f828a");
  }
  return canvas;
}
function backdrop(color, light) {
  const c = createCanvas(1920, 1080),
    g = c.getContext("2d");
  g.fillStyle = color;
  g.fillRect(0, 0, 1920, 1080);
  const lightbox = g.createRadialGradient(1410, 200, 10, 1110, 230, 1370);
  lightbox.addColorStop(0, "#ffffffad");
  lightbox.addColorStop(0.6, light + "50");
  lightbox.addColorStop(1, "#00000020");
  g.fillStyle = lightbox;
  g.fillRect(0, 0, 1920, 1080);
  const floor = g.createLinearGradient(0, 700, 0, 1080);
  floor.addColorStop(0, "#ffffff00");
  floor.addColorStop(0.65, "#ffffff38");
  floor.addColorStop(1, "#ffffff12");
  g.fillStyle = floor;
  g.fillRect(0, 700, 1920, 380);
  return c;
}
// The first three marks below are extracted directly from the captured UI.
const crops = {
  amanicare: [20, 20, 138, 48],
  videx: [20, 30, 140, 45],
  playconnect: [76, 10, 197, 48],
};
const timing = {
  wano256: 29,
  "sauti-yo": 29,
  mwalimu: 21,
  netsage: 18,
  amanicare: 16,
  "open-source": 17,
  videx: 19,
  nyondo: 17,
  nextchapter: 17,
  tuviora: 17,
  "sauti-yo-business": 17,
  playconnect: 18,
};
function reel(key) {
  const folder = dir + "raw/" + key + "/",
    { frames, events, end } = JSON.parse(fs.readFileSync(folder + "take.json"));
  const start = frames[0].time;
  let cursor = 0,
    img,
    previous;
  return {
    duration: end - start,
    events: events.map((e) => ({ ...e, time: e.time - start })),
    async sample(seconds) {
      while (
        cursor + 1 < frames.length &&
        frames[cursor + 1].time <= start + seconds
      )
        cursor++;
      if (previous !== cursor) {
        img = await loadImage(folder + frames[cursor].file);
        previous = cursor;
      }
      return img;
    },
  };
}
async function markFor(slug, clip) {
  if (!crops[slug]) return loadImage(dir + "marks/" + slug + ".png");
  const [x, y, w, h] = crops[slug],
    logo = createCanvas(w, h);
  logo.getContext("2d").drawImage(await clip.sample(0), x, y, w, h, 0, 0, w, h);
  return logo;
}
// Each motif is drawn in the product's own colour space.
function motif(g, key, t, ink) {
  g.save();
  g.translate(960, 540);
  g.strokeStyle = ink;
  g.fillStyle = ink;
  g.globalAlpha = 0.12;
  g.lineWidth = 4;
  const path = (fn) => {
    g.beginPath();
    fn();
    g.stroke();
  };
  if (key === "wano256" || key === "amanicare" || key === "playconnect") {
    for (let i = 0; i < 9; i++) {
      g.save();
      g.rotate(t * 0.14 + i * 0.17);
      path(() =>
        g.ellipse(
          key === "playconnect" ? 380 : 0,
          0,
          270 + i * 72 + 35 * Math.sin(t + i),
          key === "amanicare" ? 410 + i * 25 : 150 + i * 56,
          0,
          0,
          Math.PI * 2,
        ),
      );
      g.restore();
    }
  } else if (key.includes("sauti") || key === "netsage") {
    for (let i = -52; i < 53; i++) {
      let h =
        key === "netsage"
          ? 60 + 370 * Math.pow(Math.cos(i * 0.11 + t), 10)
          : 45 +
            390 *
              Math.abs(Math.sin(i * 0.12 + t) * Math.sin(i * 0.04 - t * 0.5));
      rect(g, i * 21, -h, 7, 2 * h, 4, ink);
    }
  } else if (
    key === "mwalimu" ||
    key === "nextchapter" ||
    key === "open-source"
  ) {
    for (let i = 1; i <= 15; i++) {
      let y = i * 65 - 580 + 45 * Math.cos(t + i * 0.12);
      path(() => {
        g.moveTo(-980, y - 60);
        g.quadraticCurveTo(-450, y - 200, 0, y + 70);
        g.quadraticCurveTo(450, y - 200, 980, y - 60);
      });
    }
  } else {
    g.rotate(key === "videx" ? -0.38 : key === "tuviora" ? 0.65 : 0.15);
    for (let i = -12; i < 12; i++)
      rect(
        g,
        i * 112 + 80 * Math.sin(t),
        -800,
        26 + 18 * Math.sin(i * 0.4 + t),
        1600,
        4,
        ink,
      );
  }
  g.restore();
}
const data = {};
for (const [slug, [title, , , , , script]] of Object.entries(shots)) {
  const chapters = script.split("|").map((s) => s.split(":")[1]);
  data[slug] = { title, seconds: timing[slug], chapters };
}
fs.writeFileSync("src/films.json", JSON.stringify(data, null, 2) + "\n");
async function render(slug, posterOnly) {
  const [name, tag, ink, light, cover] = shots[slug],
    { seconds } = data[slug];
  const canvas = createCanvas(1920, 1080),
    g = canvas.getContext("2d");
  const bg = backdrop(light, ink),
    devices = {};
  for (const id of new Set(cover)) {
    const img = await loadImage("review.local/v5/frames/" + slug + id + ".jpg");
    devices[id] = hardware(img, img.width < img.height);
  }
  const shadow = createCanvas(1200, 120),
    sh = shadow.getContext("2d");
  sh.scale(10, 1);
  const shade = sh.createRadialGradient(60, 60, 0, 60, 60, 60);
  shade.addColorStop(0, "#07102086");
  shade.addColorStop(0.74, "#08112640");
  shade.addColorStop(1, "#00000000");
  sh.fillStyle = shade;
  sh.fillRect(0, 0, 120, 120);
  function device(id, x, y, w, angle = 0) {
    const layer = devices[id],
      h = (w * layer.height) / layer.width;
    g.drawImage(shadow, x - w * 0.6, y - 36, w * 1.2, 90);
    g.save();
    g.translate(x, y);
    g.rotate(angle);
    g.drawImage(layer, -w / 2, -h, w, h);
    g.restore();
  }
  function title(str, size, x, y, opacity = 1, align = "center") {
    g.save();
    g.globalAlpha = clamp(opacity);
    g.textAlign = align;
    g.font = "bold " + size + "px Manrope";
    g.fillStyle = ink;
    g.fillText(str, x, y, 1710);
    g.restore();
  }
  function arrangement(t, poster = false) {
    const phone = cover[1],
      x = phone ? 864 : 960,
      slide = poster ? 1 : ease(t);
    const width = (phone ? 1450 : 1520) * (1 - 0.065 * (1 - slide));
    device(
      cover[0],
      x - 90 * (1 - slide),
      963 + 60 * (1 - slide),
      width,
      -0.019 * (1 - slide),
    );
    if (phone)
      device(phone, 1530 + 210 * (1 - slide), 969, 315, 0.025 * (1 - slide));
  }
  g.drawImage(bg, 0, 0);
  arrangement(1, true);
  fs.writeFileSync(out + slug + ".webp", canvas.toBuffer("image/webp", 90));
  const thumb = createCanvas(320, 180);
  thumb.getContext("2d").drawImage(canvas, 0, 0, 320, 180);
  fs.writeFileSync(
    out + slug + "-thumb.webp",
    thumb.toBuffer("image/webp", 80),
  );
  if (posterOnly) return;
  const clip = reel(slug),
    mobile = slug === "wano256" ? reel(slug + "-phone") : null,
    logo = await markFor(slug, clip);
  const rank = Object.keys(shots).indexOf(slug);
  const start = 2.65,
    end = seconds - 3.85,
    split = end - (mobile ? 5.3 : 0);
  const shell = hardware(createCanvas(1280, 800)),
    phone = mobile ? hardware(createCanvas(390, 844), true) : null;
  function screen(body, img, x, y, z, isMobile) {
    g.save();
    g.translate(x, y);
    g.scale(z, z);
    const w = body.width,
      h = body.height;
    g.drawImage(shadow, -w * 0.56, h / 2 - 44, w * 1.12, 84);
    g.drawImage(body, -w / 2, -h / 2);
    const left = -img.width / 2,
      top = -h / 2 + (isMobile ? 23 : 34);
    g.beginPath();
    g.roundRect(left, top, img.width, img.height, isMobile ? 70 : 15);
    g.clip();
    g.drawImage(img, left, top);
    g.restore();
  }
  function brand(t, closing) {
    const v = ease(t / 0.85),
      side = rank % 2 ? 1 : -1;
    motif(g, slug, t + (closing ? 1 : 0), ink);
    g.save();
    g.translate(960, closing ? 428 : 505);
    const wide = logo.width / logo.height > 2,
      w = Math.min(
        wide ? 690 : 295,
        logo.width,
        (logo.width / logo.height) * 250,
      ),
      h = (w * logo.height) / logo.width;
    const compact = !wide || crops[slug] || slug === "sauti-yo-business";
    g.translate(0, compact ? -66 : 0);
    g.save();
    if (closing) {
      g.translate(0, 100 * (1 - v));
      g.scale(0.8 + 0.2 * v, 0.8 + 0.2 * v);
    } else if (rank % 4 === 0) {
      g.beginPath();
      g.arc(0, 0, 480 * v, 0, Math.PI * 2);
      g.clip();
    } else if (rank % 4 === 1) {
      g.beginPath();
      g.rect(-440, -220, 880 * v, 440);
      g.clip();
    } else if (rank % 4 === 2) {
      g.rotate(-0.34 * (1 - v));
      g.scale(v, v);
    } else g.translate(side * 1260 * (1 - v), 0);
    g.globalAlpha = v;
    const z = 1 + 0.022 * Math.sin(t);
    g.scale(z, z);
    if (crops[slug])
      rect(g, -w / 2 - 14, -h / 2 - 10, w + 28, h + 20, 15, "white");
    g.drawImage(logo, -w / 2, -h / 2, w, h);
    g.restore();
    if (compact)
      title(name, 76, 0, h / 2 + 103 + 45 * (1 - v), ease((t - 0.2) / 0.75));
    if (closing) {
      const reveal = ease((t - 0.48) / 0.74),
        y = h / 2 + (compact ? 192 : 105);
      rect(g, -85 * reveal, y - 53, 170 * reveal, 3, 1, ink);
      title(tag, 44, 0, y + 28 + 24 * (1 - reveal), reveal);
    }
    g.restore();
  }
  const cues = [
    start - 0.4,
    end,
    ...clip.events
      .filter(
        (e) => e.action.startsWith("click") || e.action.startsWith("select"),
      )
      .map((e) => start + (e.time / clip.duration) * (split - start)),
  ];
  const pulse = cues
    .map(
      (t) => "between(t," + t.toFixed(3) + "," + (t + 0.135).toFixed(3) + ")",
    )
    .join("+");
  const master = dir + "masters/" + slug + ".mp4";
  const tools = [
    "-loglevel",
    "error",
    "-y",
    "-f",
    "rawvideo",
    "-pix_fmt",
    "rgba",
    "-s",
    "1920x1080",
    "-r",
    "24",
    "-i",
    "pipe:0",
    "-ss",
    String(Object.keys(shots).indexOf(slug) * 2.5),
    "-i",
    audio + fs.readdirSync(audio).find((s) => s.endsWith(".wav")),
    "-af",
    "volume='1.16+0.17*(" +
      pulse +
      ")':eval=frame,afade=in:d=0.6,afade=out:st=" +
      (seconds - 1.4) +
      ":d=1.4",
    "-t",
    String(seconds),
    "-c:a",
    "aac",
    "-b:a",
    "144k",
    "-c:v",
    "libx264",
    "-threads",
    "3",
    "-preset",
    "veryfast",
    "-crf",
    "15",
    "-pix_fmt",
    "yuv420p",
    master,
  ];
  const ff = spawn("ffmpeg", tools, { stdio: ["pipe", "ignore", "inherit"] });
  const done = once(ff, "close");
  for (let frame = 0; frame < 24 * seconds; frame++) {
    const t = frame / 24;
    g.drawImage(bg, 0, 0);
    const enter = ease((t - start + 0.88) / 0.88),
      exit = ease((t - end) / 0.82);
    if (enter < 1) {
      g.save();
      g.globalAlpha = 1 - enter;
      brand(t, false);
      g.restore();
    }
    if (enter > 0 && exit < 1) {
      const progress = clamp((t - start) / (split - start)),
        frameImage = await clip.sample(progress * clip.duration);
      const pan = mobile ? ease((t - split + 0.5) / 1) : 0;
      const side = rank % 2 ? 1 : -1;
      g.save();
      g.globalAlpha = enter * (1 - exit);
      screen(
        shell,
        frameImage,
        960 - pan * 218 + side * 650 * (1 - enter),
        535 + (1 - enter) * 355 + exit * 350,
        (0.955 + 0.045 * Math.sin(progress * Math.PI)) *
          (0.78 + 0.22 * enter) *
          (1 - 0.22 * pan) *
          (1 - 0.19 * exit),
        false,
      );
      if (mobile && pan > 0)
        screen(
          phone,
          await mobile.sample(
            clamp((t - split) / (end - split)) * mobile.duration,
          ),
          1502 + 740 * (1 - pan),
          545 + exit * 300,
          1,
          true,
        );
      g.restore();
    }
    if (exit > 0) {
      g.save();
      g.globalAlpha = exit;
      brand(t - end, true);
      g.restore();
    }
    g.fillStyle = "rgba(0,0,0," + ease((t - seconds + 0.46) / 0.46) + ")";
    g.fillRect(0, 0, 1920, 1080);
    if (!ff.stdin.write(canvas.data())) await once(ff.stdin, "drain");
  }
  ff.stdin.end();
  if ((await done)[0]) throw Error("Master export failed");
  const delivery = spawn(
    "ffmpeg",
    [
      "-loglevel",
      "error",
      "-y",
      "-i",
      master,
      "-threads",
      "3",
      "-c:v",
      "libx264",
      "-crf",
      "21",
      "-preset",
      "fast",
      "-movflags",
      "+faststart",
      "-c:a",
      "copy",
      out + slug + ".mp4",
    ],
    { stdio: "inherit" },
  );
  if ((await once(delivery, "close"))[0]) throw Error("Web encode failed");
  console.log(name, seconds);
}
(async () => {
  for (const k of process.argv.slice(2)) await render(k, !!process.env.POSTERS);
})();
