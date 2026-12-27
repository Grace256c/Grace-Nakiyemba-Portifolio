# Grace Nakiyemba · Software & AI Engineer

React 19 portfolio for [Grace Nakiyemba](https://github.com/Grace256c), based in Kampala, Uganda. The [production website](https://gracenakiyemba.netlify.app/) changes only after deployment.

## Development

Use Node 24 and the committed npm lockfile.

```sh
npm ci
npm run dev
npm run lint
npm test
npm run build
npm run preview
```

The build runs Vite and then pages.js. Serve dist/ at the domain root. Each work page gets static canonical and social metadata. Use the preview server to verify those tags. Netlify detects the hidden contact schema in index.html. Local preview suppresses delivery. Test delivery after an approved deployment.

## Content

- [Design and evidence record](REDESIGN.md)
- src/App.jsx contains navigation, the portrait, homepage composition and footer.
- src/projects.js supplies the ranked archive, case studies and social previews. Keep slugs unique and update screenshot dimensions and alt text together. Keep the first four entries in homepage order.
- src/Work.jsx renders the index, filters and study template.
- src/Profile.jsx records pull request statuses as a dated snapshot. Verify the state on GitHub before updating the date.
- src/Contact.jsx handles form submission. Keep the static Netlify fields in sync.
- src/index.css contains typography, colours and responsive layout. The site uses no timed animation.
- public/ contains existing résumé and web-ready product captures. Retain original assets in src/assets/.

Before publishing a new entry, check public access, authorship and the destination of any demo link. Obtain permission for photographs, private work and third-party material.
