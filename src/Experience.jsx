import { Awards } from "./Awards";
import { useState, useEffect } from "react";
import { ArrowUpRight, CodeXml, Terminal } from "lucide-react";

const skills = [
  [
    "Software & Backend Engineering",
    "Python, Django REST Framework and FastAPI for REST APIs, with SQL and PostgreSQL for data modelling.",
    "/work/netsage/",
    "NetSage incident APIs",
  ],
  [
    "Frontend & Digital Product Development",
    "Responsive interfaces built with React, Next.js, TypeScript, JavaScript, semantic HTML, CSS and Tailwind.",
    "/work/mwalimu/",
    "Mwalimu offline revision",
  ],
  [
    "Applied AI & Data",
    "Retrieval-augmented generation for legal search. Coursework in AI agents, simulated network tools and answer evaluation.",
    "/work/sauti-yo/",
    "Sauti Yo retrieval",
  ],
  [
    "Blockchain & Web3",
    "BSV coursework in protocol design and proof of work. Currently studying Ethereum and smart contracts.",
    "#education",
    "Blockchain credentials",
  ],
  [
    "Cloud, Cybersecurity & Emerging Technologies",
    "Cloud deployment and incident monitoring. Exploring cybersecurity, IoT and embedded programming in C++.",
    "/work/netsage/",
    "Network monitoring",
  ],
  [
    "Software Quality & Open-source Collaboration",
    "Git, GitHub and Linux for issue reproduction and review. Automated testing, GitHub Actions, release checks and recovery guides.",
    "/open-source/",
    "Contribution evidence",
  ],
];

function Capabilities() {
  return (
    <div className="capabilities">
      <h3>Technical capabilities</h3>
      {skills.map(([area, detail, href, label]) => (
        <div key={area}>
          <h4>{area}</h4>
          <p>{detail}</p>
          <a href={href}>
            {label} <ArrowUpRight />
          </a>
        </div>
      ))}
    </div>
  );
}

/** @type {{id:string,label:string,title:string, entries:[string,string,string,import("react").ReactNode][]}[]} */
const sections = [
  {
    id: "engineering",
    label: "Engineering",
    title: "Engineering & Professional Experience",
    entries: [
      [
        "2025 – Present",
        "Software & AI Engineer",
        "Independent & Collaborative Projects",
        <p key="projects">
          I design APIs, integrate backend services and test full-stack
          applications. My projects include an AI assistant for legal research
          and an offline study tool.{" "}
          <a href="/work/">
            Explore projects <ArrowUpRight />
          </a>
        </p>,
      ],
      [
        "21 May – 21 June 2026",
        "Python Development Intern",
        "Codveda Technologies",
        "Built and tested three Python applications for blogging, student records and task management. Debugged data handling across the applications.",
      ],
    ],
  },
  {
    id: "leadership",
    label: "Leadership",
    title: "Leadership & Community",
    entries: [
      [
        "Nov 2026 – Present",
        "Community Council member",
        "Open Data Ensemble",
        "Facilitated the 2 December council discussion on collaboration between contributors and project teams.",
      ],
      [
        "Aug 2026 – Present",
        "Mentor and lead facilitator",
        "Women Ascension · WALUAIS",
        "Designed STEAM sessions on responsible AI, data analysis and project planning. Guided participants from identifying a problem to outlining a solution.",
      ],
      [
        "2026 – Present",
        "Class president",
        "Groundbreaker Talents · Cohort 6",
        "Represent about 40 learners, communicate cohort concerns to programme staff and follow up on agreed actions.",
      ],
      [
        "Oct 2026",
        "Community call speaker",
        "Open Data Ensemble",
        "Presented “My Open Source Contribution Journey with ODE” to fellow contributors.",
      ],
      [
        "2026",
        "Peer mentor and co-facilitator",
        "Build Her Tech",
        "Co-led technical learning sessions for women entering technology.",
      ],
      [
        "2026",
        "Guest speaker",
        "Women Techmakers Mbarara, GDG Cloud Mbarara and Women Ascension UK",
        "Spoke at International Women’s Day and the International Day of Women and Girls in Science.",
      ],
    ],
  },
  {
    id: "awards",
    label: "Awards",
    title: "Awards & Recognition",
    entries: [],
  },
  {
    id: "education",
    label: "Education",
    title: "Education & Credentials",
    entries: [
      [
        "Jul 2026 – Present",
        "Software & AI Engineering",
        "Turing College",
        "Certificate programme in progress, with completion expected in January 2027. Coursework includes AI agents and evaluating retrieval systems.",
      ],
      [
        "Jan 2026 – Present",
        "Software engineering scholar",
        "Groundbreaker Talents",
        "Currently studying software engineering as a Cohort 6 scholarship recipient.",
      ],
      [
        "Oct 2026",
        "Blockchain certifications",
        "Higher Learning by BSV Association",
        <ul key="bsv">
          <li>20 Oct · Proof-of-Work: The Only Viable Consensus Mechanism</li>
          <li>19 Oct · BSV Basics: Protocol and Design</li>
          <li>14 Oct · Introduction to Blockchain Technology</li>
        </ul>,
      ],
      [
        "Sep 2026",
        "Aspire Leaders Program",
        "Aspire Institute",
        "Completed 40 hours of leadership coursework, including critical thinking and professional communication.",
      ],
      [
        "Feb – Jun 2026",
        "Software Engineering with Python",
        "Refactory Academy",
        "Completed the certificate programme in Python application development.",
      ],
      [
        "2026",
        "Software development",
        "ioTec She Builds Code Camp",
        "Resolved dependency issues and verified builds for a React and TypeScript application backed by Convex.",
      ],
      [
        "2026",
        "Project Planning & Management",
        "University of Virginia",
        "Coursework in project planning and management.",
      ],
      [
        "2025",
        "Software Development",
        "Code Queen",
        "Completed training in web development with JavaScript.",
      ],
    ],
  },
  {
    id: "additional",
    label: "Additional Roles",
    title: "Additional Professional Experience",
    entries: [
      [
        "Jan 2025 – Present",
        "Technical content creator",
        "Independent publishing on LinkedIn",
        "Write about software engineering and career development for a professional audience.",
      ],
      [
        "2025 · Examination cycle",
        "Data entry and examination support",
        "Uganda National Examinations Board",
        "Processed confidential examination records and organised examination materials for storage.",
      ],
      [
        "2024 – 2025",
        "Social media manager",
        "CTK Worship Team",
        "Planned digital communications and promoted community events.",
      ],
      [
        "From 2021",
        "Office assistant",
        "Kyambogo University",
        "Maintained departmental files and supported routine data entry.",
      ],
      [
        "2020 – 2021",
        "Sales administration",
        "SB Veterinary Drugshop",
        "Recorded sales and maintained day-to-day business records.",
      ],
    ],
  },
];
function Contribution() {
  return (
    <article className="record contribution">
      <img src="/ode-career.png" alt="" width="68" height="68" />
      <div>
        <div className="org">Open Data Ensemble</div>
        <h3>Open-source Contributor</h3>
        <p>
          I work with maintainers to make offline data collection more reliable.
          I’ve improved form loading, keyboard accessibility and CLI
          synchronisation. I also write automated tests, maintain CI/CD checks,
          validate releases and document installation and recovery.
        </p>
      </div>
      <small>2026 – Present</small>
      <a href="/open-source/">
        View Contributions <ArrowUpRight />
      </a>
    </article>
  );
}

function Categories() {
  const [current, setCurrent] = useState(sections[0].id);
  useEffect(() => {
    function sync() {
      const selected = sections.find(({ id }) => location.hash === "#" + id);
      setCurrent(selected?.id ?? sections[0].id);
    }
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  return (
    <nav aria-label="Experience categories" className="categories">
      {sections.map(({ id, label }) => (
        <a
          key={id}
          href={"#" + id}
          aria-current={current === id ? "location" : undefined}
        >
          <span>{label}</span>
        </a>
      ))}
    </nav>
  );
}

export function Profile() {
  return (
    <div className="wrap block career">
      <div className="careerIntro">
        <div>
          <h1>Experience</h1>
          <p>
            My work spans software and AI engineering, business administration,
            technical education and community leadership.
          </p>
        </div>
        <img
          src="/grace-speaking.webp"
          srcSet="/grace-speaking-small.webp 640w, /grace-speaking.webp 1120w"
          sizes="(max-width: 700px) 86vw, (max-width: 1349px) 40vw, 534px"
          width="1120"
          height="760"
          fetchPriority="high"
          alt="Grace Nakiyemba facing the audience as she speaks into a handheld microphone"
        />
      </div>
      <div className="careerBody">
        <Categories />
        <div>
          {sections.map(({ id, title, entries }) => (
            <section id={id} key={id} tabIndex={-1} aria-label={title}>
              <h2>{title}</h2>
              {id === "engineering" && <Contribution />}
              {id === "awards" ? (
                <Awards />
              ) : (
                <div className="roles">
                  {entries.map(([date, role, org, detail]) => (
                    <article key={role} className="record">
                      {id === "engineering" && (
                        <div className="roleSymbol" aria-hidden="true">
                          {org === "Codveda Technologies" ? (
                            <Terminal />
                          ) : (
                            <CodeXml />
                          )}
                        </div>
                      )}
                      {org === "Open Data Ensemble" && (
                        <img
                          src="/ode-career.png"
                          width="52"
                          height="52"
                          alt=""
                        />
                      )}
                      <div className="roleCopy">
                        <div className="org">{org}</div>
                        <h3>{role}</h3>
                        {typeof detail === "string" ? <p>{detail}</p> : detail}
                      </div>
                      <small>{date}</small>
                    </article>
                  ))}
                </div>
              )}
              {id === "engineering" && <Capabilities />}
              {id === "leadership" && (
                <a className="engage" href="#contact">
                  Invite me to speak or facilitate a workshop <ArrowUpRight />
                </a>
              )}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
