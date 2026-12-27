import { mkdir, readFile, writeFile, readdir } from "node:fs/promises";
import { projects } from "./src/projects.js";
const base = "https://gracenakiyemba.netlify.app";
const template = await readFile("dist/index.html", "utf8");
const portrait = (await readdir("dist/assets")).find((file) =>
  file.startsWith("Grace-"),
);
function escape(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;");
}
async function render(path, name, summary, image) {
  const title = escape(name),
    description = escape(summary);
  const html = template.replace(
    /<title>.*?<\/title>/,
    `<title>${title}</title>
<link rel="canonical" href="${base + path}">
<meta name="description" content="${description}">
<meta property="og:type" content="website">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${base + path}">
<meta property="og:image" content="${base}/${image}">
<meta name="twitter:card" content="summary_large_image">`,
  );
  await mkdir("dist" + path, { recursive: true });
  await writeFile("dist" + path + "index.html", html);
}
await render(
  "/",
  "Grace Nakiyemba | Software & AI Engineer",
  "Software and AI engineering in Kampala, Uganda. Explore legal retrieval, telecom applications and Open Data Ensemble contributions.",
  "assets/" + portrait,
);
await render(
  "/work/",
  "Work archive | Grace Nakiyemba",
  "Search engineering projects by product, technology or discipline.",
  "Netsage.webp",
);
for (const p of projects)
  await render(
    "/work/" + p.slug + "/",
    p.name + " | Grace Nakiyemba",
    p.summary,
    p.image + ".webp",
  );
await writeFile(
  "dist/404.html",
  template.replace("</head>", '<meta name="robots" content="noindex"></head>'),
);
