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
  if (!full)
    return (
      <section className="band" id="open-source">
        <div className="wrap block brief">
          <h2>Open Source</h2>
          <div>
            <p>
              I work with Open Data Ensemble contributors on tools for offline
              data collection. My pull requests cover form performance, keyboard
              access and automated release checks.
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
        The film shows the community website, including its collection,
        synchronisation and analysis views. ODE is a collaborative project.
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
    </section>
  );
}
/** @type {{title:string, entries:[string,string,string,import("react").ReactNode][]}[]} */
const history = [
  {
    title: "Professional Experience",
    entries: [
      [
        "2025 – Present",
        "Software engineer",
        "Independent projects",
        "I design APIs, build interfaces and test software for legal information, education and network monitoring.",
      ],
      [
        "Mar – Jun 2025",
        "Python development intern",
        "Codveda Technologies",
        "I built and tested a blog, a student management system and a task manager during a remote internship.",
      ],
      [
        "Two years",
        "Data entry and examination support",
        "Uganda National Examinations Board",
        "I processed examination data under confidentiality procedures and helped shelve examination materials in 2025.",
      ],
      [
        "2021 – 2022",
        "Office assistant",
        "Kyambogo University · Faculty of Civil Engineering",
        "I maintained files, organised documents and entered administrative records.",
      ],
      [
        "2020 – 2021",
        "Data entry and sales records",
        "SB Veterinary Drugshop",
        "I recorded sales and maintained day-to-day business records.",
      ],
    ],
  },
  {
    title: "Open-source & Technical Collaboration",
    entries: [
      [
        "2026",
        "Software contributor",
        "Open Data Ensemble",
        <>
          I collaborated on offline data collection tools, from form performance
          to release testing.{" "}
          <a href="/open-source/">
            View contributions <ArrowUpRight />
          </a>
        </>,
      ],
      [
        "2026",
        "Hackathon team member",
        "Africa’s Talking and Code Queen",
        "My teams placed first with AmaniCare and KaCyber SafeMove, and second with Sauti Yo and PlayConnect.",
      ],
    ],
  },
  {
    title: "Leadership & Facilitation",
    entries: [
      [
        "2026 – Present",
        "Class president",
        "Groundbreaker Talents · Cohort 6",
        "I coordinate communication between approximately 40 learners and the programme team.",
      ],
      [
        "2 Dec 2026",
        "Community Council facilitator",
        "Open Data Ensemble",
        "I led a discussion on how contributors collaborate across the project.",
      ],
      [
        "2026",
        "STEAM and AI facilitator",
        "Women Ascension · WALUAIS",
        "I prepared and led sessions on systems thinking, responsible AI, data analysis and project development.",
      ],
      [
        "2026",
        "Mentorship co-facilitator",
        "Build Her Tech",
        "I co-led peer learning sessions for women entering technology.",
      ],
      [
        "2026",
        "Guest speaker",
        "GDG Cloud Mbarara, Women Techmakers Mbarara and Women Ascension UK",
        "I spoke at International Women’s Day and the International Day of Women and Girls in Science.",
      ],
      [
        "Jan 2025 – Present",
        "Technical content creator",
        "LinkedIn · Independent publishing",
        "I explain technology and career development to a professional audience.",
      ],
      [
        "2024 – 2025",
        "Social media manager",
        "CTK Worship Team",
        "I planned digital communication and promoted events.",
      ],
    ],
  },
  {
    title: "Education & Professional Development",
    entries: [
      [
        "Jul 2026 – Present",
        "Software & AI Engineering",
        "Turing College",
        "In progress, with completion expected in January 2027.",
      ],
      [
        "2026 – Present",
        "Cohort 6 participant",
        "Groundbreaker Talents",
        "Ongoing training alongside my studies at Turing College.",
      ],
      [
        "Sep 2026",
        "Aspire Leaders Program",
        "Aspire Institute",
        "Completed 40 hours of leadership development.",
      ],
      [
        "Feb – Jun 2026",
        "Software Engineering with Python",
        "Refactory Academy",
        "Certificate programme completed.",
      ],
      [
        "2026",
        "Project Planning & Management",
        "University of Virginia",
        "Additional professional coursework.",
      ],
    ],
  },
];
export function Profile() {
  return (
    <div className="wrap block career">
      <h1>Experience</h1>
      {history.map(({ title, entries }) => (
        <section key={title}>
          <h2>{title}</h2>
          {entries.map(([date, role, org, detail]) => (
            <article key={role} className="record">
              <small>{date}</small>
              <div>
                <h3>{role}</h3>
                <div className="org">{org}</div>
              </div>
              <p>{detail}</p>
            </article>
          ))}
        </section>
      ))}
    </div>
  );
}
