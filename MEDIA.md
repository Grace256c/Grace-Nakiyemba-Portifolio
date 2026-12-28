# V5.1 film production · 27 December 2026

The 12 films use timestamped Chrome screencasts. The screen content comes from real application frames, including the visible pointer drawn by a listener for browser pointer events. Camera movement, device shells, logo reveals and lighting are composited in post-production. The unedited desktop captures are 1280 × 800, the mobile capture is 390 × 844 and the complete scenes are 1920 × 1080. No low-resolution recording fills a 1080p canvas. Posters use the existing high-resolution stills.

## Credits and copy

The two colours in each row are the studio treatment matched to the interface. The original logo and application colours remain intact. A headline is wording visible in the product, without a claim that it is a registered slogan. NetSage, Videx and Nyondo use proposed descriptive lines. The WANO256 and NextChapter wording also appears on their logos.

| Film | Length | MP4 bytes | Mark and copy evidence | Closing line | Studio colours |
| --- | ---: | ---: | --- | --- | --- |
| [WANO256](public/media/wano256.mp4) | 29 s | 7615766 | Repository logo and lockup | Local link to Uganda’s stories. | #153c31 · #b5cba8 |
| [Sauti Yo](public/media/sauti-yo.mp4) | 29 s | 5865990 | Frontend wordmark and strapline | Know. Act. Be heard. | #382615 · #e9c693 |
| [Mwalimu](public/media/mwalimu.mp4) | 21 s | 4606163 | Mwalimu mark and revision headline | Revise for your national exams — on any phone. | #063c44 · #a9dcda |
| [NetSage](public/media/netsage.mp4) | 18 s | 3604789 | Dashboard wordmark · proposed line | From telemetry to incident response | #182554 · #acc2ee |
| [AmaniCare](public/media/amanicare.mp4) | 16 s | 2552022 | Welcome screen mark and headline | Health guidance for every woman | #3d3021 · #f3d4bd |
| [Open Data Ensemble](public/media/open-source.mp4) | 17 s | 3880431 | ODE mark and site headline | Open source tools for data collection apps. | #212f23 · #c3d9b8 |
| [Videx](public/media/videx.mp4) | 19 s | 3365962 | Library header · proposed line | A video library in Django | #421f2c · #efbec3 |
| [Nyondo Hardware](public/media/nyondo.mp4) | 17 s | 3902513 | Dashboard logo · proposed line | From stock levels to supplier records | #1f2b47 · #c2ccde |
| [NextChapter](public/media/nextchapter.mp4) | 17 s | 4024155 | Navigation wordmark and lockup | Learn • Progress • Succeed | #233457 · #bacff4 |
| [Tuviora](public/media/tuviora.mp4) | 17 s | 4840402 | Site wordmark and headline | Every event deserves to run beautifully. | #3c293e · #eac8bd |
| [Sauti Yo Business](public/media/sauti-yo-business.mp4) | 17 s | 3837287 | Business header logo and headline | Your business. Your rights. | #423620 · #e8d6ac |
| [PlayConnect](public/media/playconnect.mp4) | 18 s | 4008546 | Landing page mark and headline | Every Athlete. Every Fan. Every Phone. | #362912 · #ebb77d |

## Capture boundaries

- WANO256 uses the current Render interface. The QR panel and empty passport are visible. There was no on-site passport scan. LocalLink is a separate prototype.
- Sauti Yo follows a fictional pay question through local guided screens. The capture makes no live retrieval claim. Mwalimu uses the earlier Musomesa interface, a fictional learner and a sample revision PDF.
- Videx and Nyondo ran with isolated sample data. Videx selects quality during upload. Nyondo uses desktop screens only. Both public repositories contain tracked databases, so source links are withheld.
- NetSage shows a simulation. ODE shows the community website. AmaniCare, Sauti Yo Business, Tuviora, NextChapter and PlayConnect are interface overviews. These films do not verify transactions, messages, medical decisions or backend availability.
- Farm2Plate retains a concept image. CleanConnect covers documentation. Essuubi and Bulimi remain text studies due to third-party photography permissions.

## Reproduction

The offline tool uses Node, FFmpeg with libx264 and AAC, and @napi-rs/canvas 1.2.1. Keep captured frames, masters and the original Sound WAV outside the published site. The following example requires those private inputs in review.local/v5/frames (posters), review.local/v51/marks (logos), review.local/v51/raw (screencasts) and review.local/audio.

```sh
mkdir -p review.local/v51/masters
npm install --prefix /tmp/studio @napi-rs/canvas@1.2.1
NODE_PATH=/tmp/studio/node_modules node scripts/studio.cjs wano256 sauti-yo mwalimu
```

To record a new take, call the function exported by scripts/capture.cjs with a Playwright Chromium page and a fresh recording directory after preparing fictional demo data and completing sign-in. Use the returned click, move and scroll helpers on actual controls, then call finish. The renderer reads take.json and its JPEG stream. The WANO256 mobile story is a separate wano256-phone take. Screen frames follow the recorded timing scaled to fit each film. The event list drives short changes in level at clicks and scene boundaries. The soundtrack starts 2.5 seconds later for each successive row and fades out over the last 1.4 seconds.

All twelve masters and deliveries passed ffprobe checks for 1920 × 1080, 24 fps, H.264 4:2:0 and stereo AAC at 48 kHz. Masters use CRF 15 and fast-start web copies use CRF 21. FFmpeg measured audio peaks between −12.3 and −7.8 dBFS across web copies. Local encoding.txt lists seconds, bytes, mean level and peak by file.

- Run bash scripts/portraits.sh with the approved collection directory as its argument. It makes stripped WebP sources and face crops from two photographs. Originals stay unchanged. Event group images were excluded because third-party clearance was unavailable.
- Sound generated one original 60-second instrumental for this commission at Grace’s request. It is used as a shared film bed with short fades. No external songs, speech or original application audio are mixed in. Source WAV SHA-256 is de310ade03fc26ddac9d5ba042bdb82bf0eb322026cc97daaddb3b5eb28cf747. The 48 kHz stereo original and matching continuation file remain local. Use is subject to the account’s Sound terms. No independent rights clearance is implied.
- Manrope is self-hosted under the accompanying SIL Open Font License.

## Public evidence and exclusions

Sauti Yo, NetSage and PlayConnect have direct commit links on their detail pages. The official résumé supports the 2026 awards, Codveda internship, technical training and public speaking. The Mwalimu project README records third place. The local meeting summary supports Community Council facilitation.

Verified public destinations include [WANO256](https://wano256-web.onrender.com/), [AmaniCare](https://amanicare-every-woman.lovable.app/), [PlayConnect](https://playconnect-africa.lovable.app/) and [Nyondo sign-in](https://nyondo-hardware-management-system.onrender.com/). These landing-page checks do not verify every backend service. The old NextChapter URL returned 404. NetSage and Essuubi deployments did not respond reliably. Public source links for AmaniCare and Nyondo remain withheld pending repository hygiene review.

Silent Guard, SenteTrack and SPIRO StudyGuard lack sufficient verified individual contribution evidence. No confidential insurance work appears on the site. The previous branch inventory is historical. The current membership and evidence links are defined in src/projects.js.
