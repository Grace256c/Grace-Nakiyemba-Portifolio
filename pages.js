import { awardFor } from "./src/awards.js";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { build } from "vite";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { projects } from "./src/projects.js";
import films from "./src/films.json" with { type: "json" };
await build({
  logLevel: "warn",
  publicDir: false,
  build: {
    ssr: "src/App.jsx",
    outDir: "node_modules/.vite/portfolio",
    rollupOptions: { output: { entryFileNames: "app.mjs" } },
  },
});
const { default: App } = await import("./node_modules/.vite/portfolio/app.mjs");
const base = "https://gracenakiyemba.netlify.app";
const template = await readFile("dist/index.html", "utf8");
const paths = [];
const person = {
  "@type": "Person",
  "@id": base + "/#grace",
  name: "Grace Nakiyemba",
  url: base + "/",
  jobTitle: "Software & AI Engineer",
  image: base + "/portrait.webp",
  sameAs: [
    "https://github.com/Grace256c",
    "https://www.linkedin.com/in/grace-nakiyemba/",
  ],
};
function escape(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;");
}
async function render(path, name, summary, p) {
  const is404 = path === "/404/",
    slug = p?.slug ?? (path === "/open-source/" ? "open-source" : ""),
    film = films[slug];
  const image =
    base +
    (film
      ? "/media/" + slug + ".webp"
      : p?.image
        ? "/" + p.image + ".webp"
        : "/portrait.webp");
  const url = base + path,
    title = escape(name),
    description = escape(summary);
  let schema = {
    "@context": "https://schema.org",
    "@type":
      path === "/work/"
        ? "CollectionPage"
        : path === "/"
          ? "ProfilePage"
          : "WebPage",
    url,
    name,
    description: summary,
    mainEntity: p
      ? {
          "@type": "CreativeWork",
          name: p.name,
          description: summary,
          contributor: person,
          award: awardFor(p.slug),
          image,
        }
      : person,
  };
  if (film)
    schema.video = {
      "@type": "VideoObject",
      name: film.title + " walkthrough",
      description: film.chapters.join(". ") + ".",
      thumbnailUrl: image,
      contentUrl: base + "/media/" + slug + ".mp4",
      duration: "PT" + film.seconds + "S",
      uploadDate: "2026-12-27T13:45:00+03:00",
    };
  const head = is404
    ? '<meta name="robots" content="noindex">'
    : `
<link rel="canonical" href="${url}">
<meta name="description" content="${description}">
<meta property="og:type" content="website">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${image}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(schema).replaceAll("<", "\\u003c")}</script>`;
  const markup = renderToString(createElement(App, { path }));
  const html = template
    .replace(/<title>.*?<\/title>/, () => "<title>" + title + "</title>" + head)
    .replace(
      /<div id="root">[\s\S]*?<\/div>/,
      () => '<div id="root">' + markup + "</div>",
    );
  if (is404) return writeFile("dist/404.html", html);
  paths.push(url);
  await mkdir("dist" + path, { recursive: true });
  await writeFile("dist" + path + "index.html", html);
}
await render(
  "/",
  "Grace Nakiyemba | Software & AI Engineer",
  "Full-stack software, applied AI and open-source engineering by Grace Nakiyemba. Watch project films, explore case studies and get in touch.",
);
await render(
  "/work/",
  "Projects | Grace Nakiyemba",
  "Explore projects by technology or discipline, from legal AI to offline learning and network monitoring.",
);
await render(
  "/open-source/",
  "Open Data Ensemble contributions | Grace Nakiyemba",
  "Explore Grace’s contributions to software performance, accessibility, synchronisation and automated release testing at Open Data Ensemble.",
);
await render(
  "/experience/",
  "Experience | Grace Nakiyemba",
  "Grace Nakiyemba’s engineering projects, technical capabilities, team awards, community leadership and credentials in software, AI and blockchain.",
);
for (const p of projects)
  await render(
    "/work/" + p.slug + "/",
    p.name + " | Grace Nakiyemba",
    p.summary,
    p,
  );
await render("/404/", "Page not found | Grace Nakiyemba", "");
await writeFile(
  "dist/robots.txt",
  "User-agent: *\nAllow: /\nSitemap: " + base + "/sitemap.xml\n",
);
await writeFile(
  "dist/sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    paths.map((url) => "<url><loc>" + url + "</loc></url>").join("\n") +
    "</urlset>",
);
