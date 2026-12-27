import { useState, useEffect } from "react";
import { ArrowUpRight } from "lucide-react";

const skills = [
  [
    "Software & Backend Engineering",
    "I design REST APIs in Python with Django REST Framework and FastAPI, and model application data with SQL and PostgreSQL.",
    "/work/netsage/",
    "NetSage incident APIs",
  ],
  [
    "Frontend & Digital Product Development",
    "My frontend projects use JavaScript, TypeScript, React and Next.js. I use semantic HTML, CSS and Tailwind to make interfaces usable across screen sizes.",
    "/work/mwalimu/",
    "Mwalimu offline revision",
  ],
  [
    "Applied AI & Data",
    "I built a retrieval-augmented generation pipeline for legal search. In coursework, I tested agentic AI with tools that query simulated network devices and evaluated how closely answers followed the evidence.",
    "/work/sauti-yo/",
    "Sauti Yo retrieval",
  ],
  [
    "Blockchain & Web3",
    "My BSV coursework covered protocol design and proof of work. I’m extending that foundation through Ethereum and smart contract study.",
    "#education",
    "Blockchain credentials",
  ],
  [
    "Cloud, Cybersecurity & Emerging Technologies",
    "My projects include cloud deployment and incident monitoring. I’m also exploring cybersecurity, IoT and embedded programming in C++.",
    "/work/netsage/",
    "Network monitoring",
  ],
  [
    "Software Quality & Open-source Collaboration",
    "I use Git, GitHub and Linux to reproduce issues, review changes and automate tests. My Open Data Ensemble contributions include GitHub Actions checks, release validation and recovery documentation.",
    "/open-source/",
    "Contribution evidence",
  ],
];

function Capabilities() {
  return (
    <div className="capabilities">
      <h3>Technical capabilities</h3>
      {skills.map(([area, detail, href, label]) => (
        <details key={area}>
          <summary>{area}</summary>
          <p>{detail}</p>
          <a href={href}>
            {label} <ArrowUpRight />
          </a>
        </details>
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
        "Software engineer",
        "Independent and team projects",
        <p>
          From API design to release testing, I develop web applications and
          coordinate delivery with other engineers. Recent projects include a
          legal search tool and an offline revision app.{" "}
          <a href="/work/">
            Explore projects <ArrowUpRight />
          </a>
        </p>,
      ],
      [
        "2026 – Present",
        "Open-source contributor",
        "Open Data Ensemble",
        <p>
          I contribute to software for offline data collection, working with
          maintainers to test changes across platforms.{" "}
          <a href="/open-source/">
            Review contributions <ArrowUpRight />
          </a>
        </p>,
      ],
      [
        "21 May – 21 Jun 2026",
        "Python development intern",
        "Codveda Technologies · Remote",
        "Developed and tested a blog, a student records system and a task manager, with particular attention to data handling and debugging.",
      ],
      [
        "2026",
        "Project lead and Scrum Master",
        "KaCyber SafeMove · Code Queen hackathon",
        "Coordinated an eight-person team on a cybersecurity prototype that earned first place in the Cohort 14 hackathon.",
      ],
      [
        "2026",
        "Software development participant",
        "ioTec She Builds Code Camp",
        "Resolved dependency issues and verified builds for a React and TypeScript application backed by Convex.",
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
        "Joined the council in November and facilitated the 2 December discussion on collaboration across the project.",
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
        "2026",
        "Peer mentor and co-facilitator",
        "Build Her Tech",
        "Co-led peer learning sessions for women entering technology.",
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
        "Participating in Cohort 6 of the software engineering scholarship programme.",
      ],
      [
        "Oct 2026",
        "Blockchain certifications",
        "Higher Learning by BSV Association",
        <ul>
          <li>14 Oct · Introduction to Blockchain Technology</li>
          <li>19 Oct · BSV Basics: Protocol and Design</li>
          <li>20 Oct · Proof-of-Work: The Only Viable Consensus Mechanism</li>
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
        "Project Planning & Management",
        "University of Virginia",
        "Professional development coursework in project planning.",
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
    label: "Additional roles",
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
function Categories() {
  const [current, setCurrent] = useState(sections[0].id);
  useEffect(() => {
    const targets = sections.map(({ id }) => document.getElementById(id));
    function sync() {
      const active = targets
        .filter(
          (el) =>
            el.getBoundingClientRect().top <= Math.min(innerHeight * 0.35, 190),
        )
        .pop();
      setCurrent(active?.id ?? sections[0].id);
    }
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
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
      <h1>Experience</h1>
      <div className="careerBody">
        <Categories />
        <div>
          {sections.map(({ id, title, entries }) => (
            <section id={id} key={id} tabIndex={-1}>
              <h2>{title}</h2>
              <div className="timeline">
                {entries.map(([date, role, org, detail]) => (
                  <article key={role} className="record">
                    <small>{date}</small>
                    <h3>{role}</h3>
                    <div className="org">{org}</div>
                    {typeof detail === "string" ? <p>{detail}</p> : detail}
                  </article>
                ))}
              </div>
              {id === "engineering" && <Capabilities />}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
