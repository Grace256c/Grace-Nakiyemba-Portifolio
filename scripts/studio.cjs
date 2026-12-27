// Offline production tool. Install @napi-rs/canvas 1.2.1 outside the web app.
const { createCanvas, loadImage, GlobalFonts } = require("@napi-rs/canvas");
const fs = require("node:fs"),
  { spawn } = require("node:child_process"),
  { once } = require("node:events");
GlobalFonts.registerFromPath("public/fonts/manrope.woff2", "Manrope");
const shots = {
  wano256: [
    "WANO256",
    "Uganda, one story at a time",
    "#153c31",
    "#b5cba8",
    "2m",
    "0:Discover Uganda|1:Browse heritage sites|qr:Open a story by QR|2:Visit the Kasubi Tombs|3:Read in Luganda|p:Heritage Passport",
  ],
  "sauti-yo": [
    "Sauti Yo",
    "From a question to a next step",
    "#382615",
    "#e9c693",
    "0m",
    "0:Know your rights|1:Choose a situation|2:Describe a pay dispute|3:Review the next steps",
  ],
  mwalimu: [
    "Mwalimu",
    "Exam revision on any screen",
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
    "A welcome tour for new users",
    "#3d3021",
    "#f3d4bd",
    "0m",
    "0:Health information|1:Meet the assistant|2:See access options",
  ],
  "open-source": [
    "Open Data Ensemble",
    "An open source collaboration",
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
    "0:Enter Videx|1:Browse the library|2:Prepare an upload|3:Play a sample clip",
  ],
  nyondo: [
    "Nyondo Hardware",
    "From stock levels to supplier records",
    "#1f2b47",
    "#c2ccde",
    "1",
    "0:Review the dashboard|1:Check stock levels|2:Inspect an item|3:Find suppliers",
  ],
  nextchapter: [
    "NextChapter",
    "Learning on a basic phone",
    "#233457",
    "#bacff4",
    "0m",
    "0:Learning beyond school|1:Explore the process|2:See who it supports",
  ],
  tuviora: [
    "Tuviora",
    "Event planning and participation",
    "#3c293e",
    "#eac8bd",
    "0m",
    "0:Event platform overview|1:Plan the event|2:Explore the features",
  ],
  "sauti-yo-business": [
    "Sauti Yo Business",
    "Legal information for small businesses",
    "#423620",
    "#e8d6ac",
    "0m",
    "0:Small business support|1:Explore the workflow|2:Review legal obligations",
  ],
  playconnect: [
    "PlayConnect",
    "An introduction to athlete discovery",
    "#362912",
    "#ebb77d",
    "1m",
    "1:Discover the platform|2:Explore ways to join|1:Connect through sport",
  ],
};
const dir = "review.local/v5/",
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
const data = {};
for (const [slug, [title, , , , , script]] of Object.entries(shots)) {
  const chapters = script.split("|").map((s) => s.split(":")[1]);
  data[slug] = { title, seconds: 6 + chapters.length * 3, chapters };
}
fs.writeFileSync("src/films.json", JSON.stringify(data, null, 2) + "\n");
async function render(slug, posterOnly) {
  const [name, tag, ink, light, cover, script] = shots[slug],
    { seconds } = data[slug];
  const steps = script.split("|").map((s) => s.split(":")),
    canvas = createCanvas(1920, 1080),
    g = canvas.getContext("2d");
  const bg = backdrop(light, ink),
    devices = {};
  for (const id of new Set([...steps.map((a) => a[0]), ...cover])) {
    const img = await loadImage(dir + "frames/" + slug + id + ".jpg");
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
  if (posterOnly) return;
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
    String(Object.keys(shots).indexOf(slug) * 3),
    "-i",
    audio + fs.readdirSync(audio).find((s) => s.endsWith(".wav")),
    "-af",
    "afade=in:d=0.6,afade=out:st=" + (seconds - 1.4) + ":d=1.4",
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
    if (t < 2.5) {
      const a = ease(t / 0.48) * (1 - ease((t - 1.95) / 0.55));
      title(name, 118, 960, 512 + 32 * (1 - a), a);
      title(tag, 44, 960, 605, a);
    } else if (t < seconds - 3.5) {
      const index = Math.floor((t - 2.5) / 3),
        v = (t - 2.5) % 3;
      const [id, label] = steps[index],
        motion = ease(v / 3);
      const width = 1430 + 104 * motion;
      const fade = ease(v / 0.36);
      if (index && v < 0.36) device(steps[index - 1][0], 960, 1018, 1534);
      g.save();
      g.globalAlpha = fade;
      device(id, 960 + (1 - fade) * 76, 1018 + (1 - fade) * 27, width);
      g.restore();
      title(
        label,
        55,
        960,
        99 + 12 * (1 - fade),
        fade * (1 - ease((v - 2.75) / 0.25)),
      );
    } else {
      const v = t - seconds + 3.5;
      arrangement(v * 1.35);
      title(name, 54, 960, 93, ease(v / 0.55));
    }
    g.fillStyle =
      "rgba(0,0,0," +
      Math.max(1 - ease(t / 0.3), ease((t - seconds + 0.55) / 0.55)) +
      ")";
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
