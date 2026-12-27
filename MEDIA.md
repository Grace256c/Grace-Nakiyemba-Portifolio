# V4 media, evidence and checks

## Recording scope

Captured with Playwright and Chrome at 1280 × 720 using existing application builds, 27 December 2026. The films feature recorded interaction. Playback timing has been edited. No production accounts, customer records, live messages or submissions were used.

| Product             | Duration | MP4 bytes | Preview bytes | What the viewer sees                                                                                                                                                                               |
| ------------------- | -------: | --------: | ------------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Sauti Yo            |     60 s |   3129538 |        103846 | A fictional pay issue, contract selection and suggested next steps in the local guided flow. This capture does not show a live model or retrieval call.                                            |
| WANO256 / LocalLink |     45 s |   1749801 |         91842 | Search by district, open Lake Bunyonyi, save a sample story and find it in the library. Local Django demo with a temporary SQLite database. No passport or QR claim in this film.                  |
| Mwalimu             |     45 s |   1531425 |         57564 | The earlier Musomesa interface running on Next.js with seeded SQLite data and a fictional learner. P7 mathematics, a sample PDF and study material. Offline and AI features are outside this take. |
| NetSage             |     45 s |   1721936 |         65285 | Django simulation of an uplink fault, telemetry, active incidents and recent alerts. No customer communications.                                                                                   |
| AmaniCare           |     25 s |    797019 |         61147 | The public welcome sequence only. USSD, SMS delivery, medical advice and private health information are outside this recording.                                                                    |
| Open Data Ensemble  |     35 s |   1879028 |         58132 | Local site export. Interactive platform overview and feedback form. The study links to Grace’s individual contributions.                                                                           |
| Showreel            |     24 s |   1320273 |             — | Four seconds from each of the six films in the order above.                                                                                                                                        |

The shorter tours follow the available public interactions. The project pages provide equivalent descriptions. All six previews are silent, run for seven seconds and are separate from the full movies.

## Source and encoding

- Run bash scripts/portraits.sh with the approved collection directory as its argument. It makes stripped WebP sources and face crops from two photographs. Originals stay unchanged. Event group images were excluded because third-party clearance was unavailable.
- With the original local inputs, run python3 scripts/films.py and then python3 -B scripts/reel.py. FFmpeg requires libx264, AAC, drawtext and DejaVu Sans. The take table records cuts, titles, poster frames and chapter text. Recutting requires access to review.local/raw, review.local/frames and review.local/audio. Keep these directories private.
- Full films use H.264, 24 fps, CRF 20, 4:2:0, fast-start MP4 and stereo AAC at 112 kbps. Short previews use 800 × 450, 18 fps and CRF 24. Delivery uses the existing static site. Browser network inspection showed zero MP4 requests before a deliberate play action.
- Sound generated one original 60-second instrumental for this commission at Grace’s request. It is used as a shared film bed with short fades. No external songs, speech or original application audio are mixed in. Source WAV SHA-256 is de310ade03fc26ddac9d5ba042bdb82bf0eb322026cc97daaddb3b5eb28cf747. The 48 kHz stereo original and matching continuation file remain local. Use is subject to the account’s Sound terms. No independent rights clearance is implied.
- Manrope is self-hosted under the accompanying SIL Open Font License. LocalLink credits the lake photograph to flowcomm via Wikimedia Commons, CC BY 2.0.

## Public evidence and exclusions

The featured order follows the V4 brief. Sauti Yo, NetSage and PlayConnect have direct commit links on their detail pages. The official résumé supports the 2026 awards, Codveda internship, technical training and public speaking. The Mwalimu project README records third place. The local meeting summary supports Community Council facilitation.

Verified public destinations include [WANO256](https://wano256-web.onrender.com/), [AmaniCare](https://amanicare-every-woman.lovable.app/), [PlayConnect](https://playconnect-africa.lovable.app/) and [Nyondo sign-in](https://nyondo-hardware-management-system.onrender.com/). These landing-page checks do not verify every backend service. The old NextChapter URL returned 404. NetSage and Essuubi deployments did not respond reliably. Public source links for AmaniCare and Nyondo remain withheld pending repository hygiene review.

CropXcel, Silent Guard, SenteTrack and SPIRO StudyGuard lack sufficient verified individual contribution evidence. No confidential insurance work appears on the site. The previous branch inventory is historical. The current membership and evidence links are defined in src/projects.js.

## Local verification

- Chrome and Firefox exercised 18 routes at 320, 375, 430, 768, 1024, 1440 and 1920 CSS pixels. No horizontal overflow or initial MP4 downloads were observed. The Chromium axe scan covered mobile and desktop pages. Manual checks included menu focus, search/reset, native media controls, a failed media request, and modal focus restoration. Complete WCAG conformance and hardware-specific behaviour require further testing.
- All six films and the introductory reel played in Chrome and Firefox. Keyboard play/pause, mute, volume, seeking and scrolling away were checked. Chrome also entered fullscreen and displayed a fallback after a simulated failed video request.
- Lighthouse 13.9.1, local mobile home page, scored 100 for performance, accessibility, best practices and SEO. The run measured 1.8 s LCP, zero CLS and 483 KiB total transfer. These are local lab results only.
- The 18 sitemap entries have distinct titles, canonical links, prerendered headings and valid JSON-LD. A missing path returned 404 in production preview. The favicon, manifest, touch icon, PDF, sitemap and robots file returned 200. Physical device bookmark behaviour and actual Netlify delivery are unverified.
