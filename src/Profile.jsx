import { ArrowUpRight } from "lucide-react";
/** @type {[number,string,string,boolean?][]} */
const prs = [
  [1097, "Formplayer", "Reduce work when opening forms and isolate sessions"],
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
  const Title = full ? "h1" : "h2";
  return (
    <section id="open-source" className={full ? "wrap block study" : "band"}>
      <div className={full ? "" : "wrap block feature"}>
        <div>
          <small>Open source</small>
          <Title>Open Data Ensemble</Title>
          <p>
            ODE helps teams collect data offline and synchronise it with their
            own server. I contribute to form performance, desktop navigation,
            release testing and website accessibility.
          </p>
          {full ? (
            <a href="https://opendataensemble.org/">
              Visit ODE <ArrowUpRight />
            </a>
          ) : (
            <a href="/open-source/">
              View open source work <ArrowUpRight />
            </a>
          )}
        </div>
        <Film slug="open-source" preview={!full} />
      </div>
      {full && (
        <>
          <FilmNotes slug="open-source" />
          <p>
            The film shows the community website, including its feedback form.
            ODE is a collaborative project.
          </p>
          <h2>Engineering contributions</h2>
          <p>Pull request status checked on 27 December 2026.</p>
          {[
            [
              "Applications and performance",
              "I reduced work during form opening, isolated sessions and adapted Desktop navigation to smaller screens.",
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
        </>
      )}
    </section>
  );
}
export function Profile() {
  return (
    <div className="wrap block">
      <section id="expertise">
        <h2>Expertise</h2>
        {[
          [
            "Backend and APIs",
            "Python, Django REST Framework, FastAPI and PostgreSQL",
            "netsage",
          ],
          [
            "Applied AI",
            "Document ingestion, semantic retrieval and grounded generation",
            "sauti-yo",
          ],
          [
            "Frontend and offline access",
            "React, TypeScript, service workers and browser storage",
            "mwalimu",
          ],
          [
            "Testing and collaboration",
            "Regression tests, GitHub Actions and release documentation",
            "",
          ],
        ].map(([topic, detail, slug]) => (
          <a
            className="entry"
            key={topic}
            href={slug ? "/work/" + slug + "/" : "/open-source/"}
          >
            <h3>{topic}</h3>
            <span>{detail}</span>
            <ArrowUpRight />
          </a>
        ))}
      </section>
      <section id="experience">
        <h2>Experience</h2>
        {[
          [
            "2025 — present",
            "Software engineer",
            "Independent and collaborative projects across AI, web applications and telecom services. I work from API and data design through interface implementation and testing.",
          ],
          [
            "March — June 2025",
            "Python development intern · Codveda Technologies",
            "I built a blog, student management system and task manager during a remote internship, with a focus on data handling, testing and debugging.",
          ],
          [
            "2026",
            "Technical training",
            "I completed the Certificate in Software Engineering with Python at Refactory Academy. I’m studying Software & AI Engineering at Turing College, with completion expected in January 2027.",
          ],
          [
            "2026",
            "Leadership and facilitation",
            "I represent Cohort 6 as class president at Groundbreaker Talents. On 2 December, I facilitated the Open Data Ensemble Community Council session on collaboration across the project.",
          ],
        ].map(([date, role, text]) => (
          <div className="row" key={role}>
            <small>{date}</small>
            <div>
              <h3>{role}</h3>
              <p>{text}</p>
            </div>
          </div>
        ))}
      </section>
      <section id="recognition">
        <h2>Recognition and speaking</h2>
        <div className="row">
          <h3>Team awards</h3>
          <p>
            In 2026, my teams took first place with AmaniCare at Africa’s
            Talking Women in Tech and KaCyber SafeMove at Code Queen Cohort 14.
            Sauti Yo and PlayConnect each received second-place recognition at
            Africa’s Talking events.
          </p>
        </div>
        <div className="row">
          <h3>Technical communication</h3>
          <p>
            I spoke at International Women’s Day 2026 with GDG Cloud Mbarara and
            Women Techmakers Mbarara, and at Women Ascension UK’s International
            Day of Women and Girls in Science. I also facilitated STEAM and AI
            sessions with Women Ascension.
          </p>
        </div>
      </section>
    </div>
  );
}
