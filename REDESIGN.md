# Portfolio design record

Baseline 7719eaa on main. React 19, Vite 8, Tailwind plugin, one stateful App, Netlify form and static résumé. No repository agent or contribution files found. Oxlint and build scripts only. The old mobile page measured 386–387 px at 375 px.

## Information design

Use a 1160 px frame with 6% gutters, a quiet ivory canvas and forest ink. Pair tightly spaced serif display type with sans-serif navigation and prose. An arched portrait with a fine brass contour anchors the introduction. Reserve champagne for ornament. Use a ruled work index with real product previews, an inverse band for public engineering evidence and a simpler reading column for background. Collapse navigation and stack content on small screens. Keep focus visible and avoid animated entrances.

Home → selected work → /work/ with search and discipline selector → /work/{slug}/. Home anchors for open source, experience, recognition, about and contact. Link the existing PDF directly. Generate HTML metadata for each work URL at build time for Netlify and social crawlers.

## Public shortlist

Editorial ratings out of five in order of complexity, authorship evidence, maturity, relevance and recognition. Multiply by 6, 5, 4, 3 and 2. A zero for recognition means no award counted. Ratings describe evidence, not usage. See data module for repository and deployment links.

| Product            | Ratings   | Total | Evidence                                                                       |
| ------------------ | --------- | ----- | ------------------------------------------------------------------------------ |
| Sauti Yo           | 5 5 4 5 0 | 86    | 02eb9db FAISS, 45b5fdd generation, c1b2cd1 tests                               |
| NetSage            | 5 5 4 5 0 | 86    | a6043a7 API, e772a98 simulator, 32c2a4d risk                                   |
| AmaniCare          | 4 4 3 4 5 | 78    | f429c52 architecture, 9572435 reminders, existing portfolio first-place credit |
| PlayConnect        | 4 5 3 4 0 | 73    | 748556a services, 0cfc358 integration                                          |
| Nyondo             | 4 5 3 4 0 | 73    | 4d8b71b roles, 64c479d dashboard                                               |
| Videx              | 3 3 2 3 0 | 50    | 61973e7 backend and frontend                                                   |
| Farm2Plate Connect | 2 4 2 3 0 | 49    | 86ecdb6 participation page, 48f4ff0 pages                                      |

Tie breaks favour distinct access patterns. No demo inferred from deployment configuration. Nyondo requires login. See live PR pages for current state. Recheck before publication.
