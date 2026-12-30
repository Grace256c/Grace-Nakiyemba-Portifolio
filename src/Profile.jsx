import { ArrowUpRight } from "lucide-react";
/** @type {[number,string,string,boolean?][]} */
const prs = [
  [1097, "Formplayer", "Optimise form loading and isolate sessions"],
  [1010, "ODE Desktop", "Adapt navigation to small screens"],
  [1185, "Synkronus CLI", "Send version headers with attachment requests"],
  [1179, "Release testing", "Validate packaged Desktop and CLI builds"],
  [1166, "CI", "Check Portal and shared dependency changes"],
  [1168, "Documentation", "Verify Synkronus installation and recovery"],
  [67, "Website", "Support keyboard navigation in the mobile menu"],
  [70, "Website", "Make validation errors accessible to assistive technology"],
  [1192, "Formplayer", "Test draft expiry and storage quota recovery"],
  [1189, "Formulus", "Document F-Droid opt-in testing"],
  [1199, "Formplayer", "Wait for back navigation in browser tests"],
  [
    1195,
    "Synkronus CLI",
    "Protect shell configuration when installer markers are malformed",
  ],
  [1194, "Android", "Check visit code acknowledgement in the draft smoke test"],
  [1193, "CI", "Update setup actions for Node.js 24"],
  [
    1191,
    "Release testing",
    "Record attachment evidence for release candidates",
  ],
  [1180, "Portal", "Test preservation of bundle contents during export"],
  [1188, "Formulus", "Explain Google Play open testing"],
  [1187, "Distribution", "Provide local WinGet manifests"],
  [
    1200,
    "Android",
    "Retry transient accessibility dump failures in tests",
    true,
  ],
  [80, "Website", "Add a community testing round page", true],
];
import { Film, FilmNotes } from "./Film";
export function OpenSource({ full = false }) {
  if (!full)
    return (
      <section className="band" id="open-source">
        <div className="wrap block brief">
          <h2>Open Source</h2>
          <div>
            <p>
              I contribute to Open Data Ensemble’s offline data collection
              tools. My changes improve form loading, keyboard navigation and
              CLI synchronisation. I also write documentation and automate
              release checks.
            </p>
            <a href="/open-source/">
              View contributions <ArrowUpRight />
            </a>
          </div>
        </div>
      </section>
    );
  return (
    <section className="wrap block study">
      <h1>Open Data Ensemble</h1>
      <p className="lead">
        Open-source tools for collecting data offline and synchronising it with
        a server.
      </p>
      <a href="https://opendataensemble.org/">
        Visit ODE <ArrowUpRight />
      </a>
      <Film slug="open-source" />
      <FilmNotes slug="open-source" />
      <p>
        The demo follows the community website’s guide to collecting,
        synchronising and analysing field data. The links below document my
        individual contributions.
      </p>
      <h2>Engineering contributions</h2>
      <p>Pull request status checked on 30 December 2026.</p>
      {[
        [
          "Applications and performance",
          "I streamlined form loading, isolated sessions and adapted Desktop navigation to smaller screens.",
          [1097, 1010],
        ],
        [
          "CLI and synchronisation",
          "I aligned attachment request headers with other CLI calls and added safeguards for shell configuration during installation.",
          [1185, 1195, 1187],
        ],
        [
          "Testing, releases and CI",
          "I added checks for Android drafts, offline storage recovery and Portal exports, and documented how to verify attachments before a release.",
          [1199, 1194, 1193, 1192, 1191, 1180, 1179, 1166, 1200],
        ],
        [
          "Website accessibility",
          "I improved mobile keyboard navigation and how validation messages reach screen reader users.",
          [67, 70, 80],
        ],
        [
          "Documentation and developer experience",
          "I worked on installation checks, recovery instructions and distribution guidance for Formulus testers.",
          [1168, 1189, 1188],
        ],
      ].map(([title, summary, ids]) => (
        <details className="topic" key={String(title)}>
          <summary>{title}</summary>
          <p>{summary}</p>
          {prs
            .filter(([id]) => Array.isArray(ids) && ids.includes(id))
            .map(([id, area, what, open]) => (
              <a
                className="pr"
                key={id}
                href={
                  "https://github.com/OpenDataEnsemble/" +
                  (area === "Website" ? "website" : "ode") +
                  "/pull/" +
                  id
                }
              >
                {area} · {what}{" "}
                <span>
                  #{id} · {open ? "Open" : "Merged"} ↗
                </span>
              </a>
            ))}
        </details>
      ))}
      <div className="actions">
        <a href="https://github.com/OpenDataEnsemble/ode/issues/1049">
          Issue #1049
        </a>
        <a href="https://github.com/OpenDataEnsemble/ode/pull/1097#pullrequestreview-6437759915">
          Formplayer review
        </a>
        <a href="https://github.com/OpenDataEnsemble/ode/actions/runs/51952916469/job/160628695593">
          Passing CLI checks
        </a>
      </div>
    </section>
  );
}
