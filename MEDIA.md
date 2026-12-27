# V5 production record · 27 December 2026

Each film uses Chrome captures of the application in motion-designed device frames. The edits move between real interface states. They do not document continuous real-time interaction. The browser loads a WebP poster until playback starts. Descriptions accompany the films on their detail pages.

| Film | Seconds | Delivery bytes | Scenes |
| --- | ---: | ---: | --- |
| [WANO256](public/media/wano256.mp4) | 24 | 8141359 | Discover Uganda · Browse heritage sites · Open a story by QR · Visit the Kasubi Tombs · Read in Luganda · Heritage Passport |
| [Sauti Yo](public/media/sauti-yo.mp4) | 18 | 4223036 | Know your rights · Choose a situation · Describe a pay dispute · Review the next steps |
| [Mwalimu](public/media/mwalimu.mp4) | 21 | 4149596 | Revision by level · Choose a subject · Find a past paper · Open the sample PDF · Explore the topics |
| [NetSage](public/media/netsage.mp4) | 18 | 4485340 | Monitor a simulated outage · Locate the shared fault · Compare network signals · Review incidents and alerts |
| [AmaniCare](public/media/amanicare.mp4) | 15 | 2478788 | Health information · Meet the assistant · See access options |
| [Open Data Ensemble](public/media/open-source.mp4) | 18 | 4314206 | Community website · Collect in the field · Synchronise records · Explore the data |
| [Videx](public/media/videx.mp4) | 18 | 2455816 | Enter Videx · Browse the library · Prepare an upload · Play a sample clip |
| [Nyondo Hardware](public/media/nyondo.mp4) | 18 | 4494923 | Review the dashboard · Check stock levels · Inspect an item · Find suppliers |
| [NextChapter](public/media/nextchapter.mp4) | 15 | 3538256 | Learning beyond school · Explore the process · See who it supports |
| [Tuviora](public/media/tuviora.mp4) | 15 | 3949850 | Event platform overview · Plan the event · Explore the features |
| [Sauti Yo Business](public/media/sauti-yo-business.mp4) | 15 | 3917669 | Small business support · Explore the workflow · Review legal obligations |
| [PlayConnect](public/media/playconnect.mp4) | 15 | 3695662 | Discover the platform · Explore ways to join · Connect through sport |

## Capture boundaries

- WANO256 uses the current Render interface. The QR panel and empty passport are visible. There was no on-site passport scan. LocalLink is a separate prototype.
- Sauti Yo follows a fictional pay question through local guided screens. The capture makes no live retrieval claim. Mwalimu uses the earlier Musomesa interface, a fictional learner and a sample revision PDF.
- Videx and Nyondo ran with isolated sample data. Videx selects quality during upload. Nyondo uses desktop screens only. Both public repositories contain tracked databases, so source links are withheld.
- NetSage shows a simulation. ODE shows the community website. AmaniCare, Sauti Yo Business, Tuviora, NextChapter and PlayConnect are interface overviews. These films do not verify transactions, messages, medical decisions or backend availability.
- Farm2Plate retains a concept image. CleanConnect covers documentation. Essuubi and Bulimi remain text studies due to third-party photography permissions.

## Reproduction

The offline tool uses Node, FFmpeg with libx264 and AAC, and @napi-rs/canvas 1.2.1. Keep captured frames, masters and the original Sound WAV outside the published site. The following example requires those private inputs in review.local/v5/frames and review.local/audio.

```sh
mkdir -p review.local/v5/masters
npm install --prefix /tmp/studio @napi-rs/canvas@1.2.1
NODE_PATH=/tmp/studio/node_modules node scripts/studio.cjs wano256 sauti-yo mwalimu
```

All twelve masters and deliveries passed ffprobe checks for 1920 × 1080, 24 fps, H.264 4:2:0 and stereo AAC at 48 kHz. Masters use CRF 15 and fast-start web copies use CRF 21. FFmpeg measured audio peaks between −13.7 and −10.2 dBFS across web copies. Local encoding.txt lists seconds, bytes, mean level and peak by file.

- Run bash scripts/portraits.sh with the approved collection directory as its argument. It makes stripped WebP sources and face crops from two photographs. Originals stay unchanged. Event group images were excluded because third-party clearance was unavailable.
- Sound generated one original 60-second instrumental for this commission at Grace’s request. It is used as a shared film bed with short fades. No external songs, speech or original application audio are mixed in. Source WAV SHA-256 is de310ade03fc26ddac9d5ba042bdb82bf0eb322026cc97daaddb3b5eb28cf747. The 48 kHz stereo original and matching continuation file remain local. Use is subject to the account’s Sound terms. No independent rights clearance is implied.
- Manrope is self-hosted under the accompanying SIL Open Font License.

## Public evidence and exclusions

Sauti Yo, NetSage and PlayConnect have direct commit links on their detail pages. The official résumé supports the 2026 awards, Codveda internship, technical training and public speaking. The Mwalimu project README records third place. The local meeting summary supports Community Council facilitation.

Verified public destinations include [WANO256](https://wano256-web.onrender.com/), [AmaniCare](https://amanicare-every-woman.lovable.app/), [PlayConnect](https://playconnect-africa.lovable.app/) and [Nyondo sign-in](https://nyondo-hardware-management-system.onrender.com/). These landing-page checks do not verify every backend service. The old NextChapter URL returned 404. NetSage and Essuubi deployments did not respond reliably. Public source links for AmaniCare and Nyondo remain withheld pending repository hygiene review.

Silent Guard, SenteTrack and SPIRO StudyGuard lack sufficient verified individual contribution evidence. No confidential insurance work appears on the site. The previous branch inventory is historical. The current membership and evidence links are defined in src/projects.js.
