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
  [1192, "Formplayer", "Test draft expiry and storage quota recovery", true],
  [1189, "Formulus", "Document F-Droid opt-in testing", true],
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
      <p>Pull request status checked on 27 December 2026.</p>
      {[
        [
          "Applications and performance",
          "I streamlined form loading, isolated sessions and adapted Desktop navigation to smaller screens.",
          [1097, 1010],
        ],
        [
          "CLI and synchronisation",
          "Attachment requests now send the same version information as other CLI calls.",
          [1185],
        ],
        [
          "Testing, releases and CI",
          "These checks cover packaged applications, shared dependencies and recovery when a browser runs out of storage.",
          [1179, 1166, 1192],
        ],
        [
          "Website accessibility",
          "I improved mobile keyboard navigation and how validation messages reach screen reader users.",
          [67, 70, 80],
        ],
        [
          "Documentation and developer experience",
          "I worked on installation checks, recovery instructions and distribution guidance for Formulus testers.",
          [1168, 1189],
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
