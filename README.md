# Grace Nakiyemba · Software & AI Engineer

React 19 portfolio for [Grace Nakiyemba](https://github.com/Grace256c). The [production website](https://gracenakiyemba.netlify.app/) changes only after deployment.

## Development

Use Node 24 and the committed npm lockfile.

```sh
npm ci
npm run dev
npm run lint
npm test
npm run build
node scripts/check-pages.mjs
npm run preview
```

The build runs Vite and then pages.js. Serve dist/ at the domain root. Each project page gets static canonical and social metadata. Use the preview server to verify those tags. Netlify detects the hidden contact schema in index.html. Local preview suppresses delivery. Test delivery after an approved deployment.

## Content

- [V5.1 review](V51.md) · [V5 direction](V5.md) · [Previous direction](V4.md) · [Film production and QA](MEDIA.md) · [Historical evidence record](REDESIGN.md)
- src/App.jsx contains navigation, the portrait, homepage composition and footer.
- src/projects.js supplies the ranked archive, case studies and social previews. Keep slugs unique and update screenshot dimensions and alt text together. Keep the first three entries in homepage order.
- src/Work.jsx renders the index, filters and study template.
- src/Experience.jsx renders the five career categories and six technical capability groups. Native fragment links select each category without removing content from the static HTML. Keep independent projects, internships, study and community roles distinct.
- src/Profile.jsx records pull request statuses as a dated snapshot. Verify the state on GitHub before updating the date.
- src/Contact.jsx handles form submission. Keep the static Netlify fields in sync.
- src/index.css contains typography, colours and responsive layout. Interactive transitions respect reduced motion settings.
- public/ contains existing résumé and web-ready product captures. Retain original assets in src/assets/.

Before publishing a new entry, check public access, authorship and the destination of any demo link. Obtain permission for photographs, private work and third-party material.

## Static pages and media

The build generates 20 indexable HTML pages with React server rendering, an XML sitemap, robots.txt and a noindex 404 page. All client routes hydrate the same components. Serve the generated files without a catch-all 200 rewrite. The default deployment origin is set in pages.js.

src/Film.jsx controls on-demand project films. Playback starts only on request. src/films.json is generated from scripts/studio.cjs. Original recordings and Sound files remain in the ignored local review directory. The committed MP4s are sufficient to build a fresh checkout.

## Optional lightbox regression checks

Serve the production build with `npm run preview -- --host 127.0.0.1 --port 4357 --strictPort`. The checks use local Chrome at /usr/bin/google-chrome and Playwright Firefox. In a second terminal run the following from the repository root.

```sh
npm install --prefix /tmp/portfolio-qa playwright@1.66.1 @axe-core/playwright@4.14.1
/tmp/portfolio-qa/node_modules/.bin/playwright install firefox
NODE_PATH=/tmp/portfolio-qa/node_modules node scripts/check-player.cjs chrome
NODE_PATH=/tmp/portfolio-qa/node_modules node scripts/check-player.cjs firefox
```

## Experience page

Run `npm run dev` and open `/experience/`. Engineering is the default. Test the links to `#leadership`, `#awards`, `#education` and `#additional` with the keyboard and browser history. Both the static page check and browser suite cover these categories.

The speaking photograph uses stripped 640px and 1120px WebP copies of the same crop. Keep the originals and photo selection sheets outside the repository. The round Open Data Ensemble mark identifies the contributor and Community Council entries. It comes from [the ODE portal assets](https://github.com/OpenDataEnsemble/ode/blob/4fff3e74/synkronus-portal/src/assets/ode-logo-round.png) and retains the [MIT notice](public/ode-career-license.txt).

Team placements and event sources live in `src/awards.js`. Keep ceremony photographs and private evidence out of the repository. Check each event listing for the name and date and verify the team result separately. The published case studies and their CreativeWork metadata share the same award data.
