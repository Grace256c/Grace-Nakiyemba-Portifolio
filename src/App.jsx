import { SocialLink } from "./SocialLink";
import { useState, useRef, useEffect } from "react";
import { ArrowUpRight, ArrowDown, ArrowUp, Menu, X } from "lucide-react";
import { Contact } from "./Contact";
import { Archive, Study, Featured } from "./Work";
import { Profile } from "./Experience";
import { OpenSource } from "./Profile";
import { projects, url } from "./projects";
const resume = "/Grace_Nakiyemba_Resume.pdf";
const links = [
  ["/", "Home"],
  ["/#about", "About"],
  ["/work/", "Projects"],
  ["/experience/", "Experience"],
  ["/open-source/", "Open Source"],
  ["/#contact", "Contact"],
];
function Mark() {
  return (
    <a className="mark" href="/" aria-label="Grace Nakiyemba home">
      <img src="/icons/96.png" width="40" height="40" alt="" />
      <span>Grace Nakiyemba</span>
    </a>
  );
}
function Social() {
  return (
    <div className="social">
      <SocialLink
        href="https://www.linkedin.com/in/grace-nakiyemba/"
        label="LinkedIn"
      />
      <SocialLink href="https://github.com/Grace256c" label="GitHub" />
    </div>
  );
}
function Header({ path }) {
  const [hash, setHash] = useState("");
  useEffect(() => {
    const sync = () => setHash(window.location.hash);
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  const sections = {
    "#skills": "/#about",
    "#about": "/#about",
    "#work": "/work/",
    "#open-source": "/open-source/",
    "#experience": "/experience/",
    "#contact": "/#contact",
  };
  const current =
    path === "/"
      ? sections[hash] || "/"
      : path.startsWith("/work/")
        ? "/work/"
        : path.startsWith("/open-source/")
          ? "/open-source/"
          : path;

  const [open, set] = useState(false),
    toggle = useRef(null);
  return (
    <header
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) set(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          set(false);
          toggle.current.focus();
        }
      }}
    >
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="wrap bar">
        <Mark />
        <button
          className="toggle"
          ref={toggle}
          aria-label="Navigation"
          aria-controls="links"
          aria-expanded={open}
          onClick={() => set(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav aria-label="Main" id="links" className={open ? "open" : ""}>
          {links.map(([href, title]) => (
            <a
              onClick={() => set(false)}
              key={href}
              aria-current={
                current === href
                  ? path === href
                    ? "page"
                    : "location"
                  : undefined
              }
              href={href}
            >
              <span>{title}</span>
            </a>
          ))}
        </nav>
        <a className="resume" href={resume}>
          Résumé <ArrowUpRight />
        </a>
      </div>
    </header>
  );
}
function Hero() {
  return (
    <section className="mast">
      <div className="wrap cover">
        <div className="intro">
          <h1>
            <span>Hello, I’m </span>Grace Nakiyemba.
          </h1>
          <div className="role">Software &amp; AI Engineer</div>
          <p>
            I build web applications and AI tools that help people find
            information and make decisions. My background in business operations
            and team leadership shapes how I design software for everyday use.
          </p>
          <div className="actions">
            <a className="button" href="#work">
              Explore Projects <ArrowDown />
            </a>
            <a href={resume}>
              View Résumé <ArrowUpRight />
            </a>
          </div>
          <Social />
        </div>
        <div className="portrait">
          <img
            src="/portrait.webp"
            srcSet="/portrait-small.webp 500w, /portrait-mid.webp 400w, /portrait.webp 616w"
            sizes="(max-width:700px) min(68vw, 314px), min(32vw, 380px)"
            alt="Grace Nakiyemba in a lilac shirt"
            fetchPriority="high"
            width="616"
            height="646"
          />
        </div>
      </div>
    </section>
  );
}
function About() {
  return (
    <section id="about" className="wrap block about">
      <img
        src="/studio.webp"
        srcSet="/studio-small.webp 500w, /studio.webp 810w"
        sizes="(max-width:700px) 88vw, 28vw"
        width="810"
        height="1080"
        alt="Grace in a white shirt and dark skirt, standing with one hand on her waist"
        loading="lazy"
      />
      <div>
        <h2>About me</h2>
        <p>
          When I build software, I start with the person who will use it. For
          Sauti Yo, that meant helping people find the legal sources behind an
          answer. For NetSage, it meant showing operators which customers a
          network incident could affect.
        </p>
        <p>
          Before working on these systems, I kept sales records, supported a
          university office and handled confidential examination data. Those
          roles taught me to ask who needs access to information and how a team
          will keep it accurate.
        </p>
        <p>
          Today I contribute to open-source tools, represent my classmates at
          Groundbreaker Talents and mentor learners through Women Ascension.
          Teaching AI and studying blockchain give me regular practice
          explaining unfamiliar ideas in plain language.
        </p>
        <a href="#skills">
          Explore skills and expertise <ArrowDown />
        </a>
      </div>
    </section>
  );
}
const expertise = [
  [
    "Software engineering",
    "Full-stack applications, REST APIs and responsive interfaces",
    "I use Python, Django REST Framework and FastAPI for backend services. On the web I work with JavaScript, TypeScript, React, Next.js, HTML, CSS and Tailwind CSS, with Node.js for build tooling.",
    "/work/netsage/",
    "NetSage architecture",
  ],
  [
    "AI & emerging technologies",
    "AI assistants, semantic search and retrieval-augmented generation",
    "I’ve used FAISS for legal search and LangChain with ChromaDB for a telecom assistant. My studies cover prompt design, LangGraph agents, blockchain and Web3. I’m exploring smart contracts.",
    "/work/telecom-operations/",
    "Telecom AI case study",
  ],
  [
    "Data & reliability",
    "SQL, offline systems, automated tests and release checks",
    "I model data in PostgreSQL and SQLite. At Open Data Ensemble, I use Git, GitHub Actions and regression tests to check how applications handle interrupted sessions and storage limits.",
    "/open-source/",
    "Open-source contributions",
  ],
  [
    "Business & administration",
    "Office operations, confidential records and sales administration",
    "I’ve organised departmental files, entered examination data and maintained sales records. I use Microsoft Office and Google Workspace to organise information and prepare documents.",
    "/experience/#additional",
    "Administrative roles",
  ],
  [
    "Leadership & communication",
    "Scrum, project coordination, public speaking and mentoring",
    "As a class president, I bring concerns to programme staff and follow up on decisions. At Women Ascension, I guide learners through responsible AI use and project planning.",
    "/experience/#leadership",
    "Speaking and facilitation",
  ],
  [
    "Professional judgement",
    "Critical thinking, adaptability and collaborative decisions",
    "In network operations, an alert alone can’t tell a team whom to notify. I connected simulated events to customer impact views so operators could assess the consequences before responding.",
    "/work/netsage/",
    "Incident response example",
  ],
];
function Skills() {
  return (
    <section className="wrap block" id="skills">
      <h2>Skills &amp; Expertise</h2>
      <div className="expertise">
        {expertise.map(([title, preview, detail, href, label]) => (
          <details key={title}>
            <summary>
              <strong>{title}</strong>
              <span>{preview}</span>
            </summary>
            <p>{detail}</p>
            <a href={href}>
              {label} <ArrowUpRight />
            </a>
          </details>
        ))}
      </div>
    </section>
  );
}
function Footer() {
  return (
    <footer id="contact">
      <div className="wrap">
        <div className="invitation">
          <h2>Let’s connect.</h2>
          <p>
            I welcome career enquiries, technical and business collaborations,
            speaking invitations and mentorship opportunities.
          </p>
          <div className="reach">
            <Contact resume={resume} />
          </div>
        </div>
        <div className="closing">
          <div className="identity">
            <img
              src="/icons/96.png"
              alt=""
              width="48"
              height="48"
              loading="lazy"
            />
            <div>
              Grace Nakiyemba<small>Software &amp; AI Engineer</small>
            </div>
          </div>
          <div className="explore">
            <h3>Explore</h3>
            {links.slice(1, 5).map(([href, title]) => (
              <a key={href} href={href}>
                {title}
              </a>
            ))}
          </div>
          <div className="connect">
            <h3>Connect</h3>
            <Social />
            <SocialLink
              href="mailto:gracenakiyemba256@gmail.com"
              label="Email"
            />
          </div>
        </div>
        <div className="signature">
          <small>© {new Date().getFullYear()} Grace Nakiyemba</small>
          <a href="#main">
            Back to top <ArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}
export default function App({ path = "/" }) {
  const project = projects.find((p) => url(p) === path);
  return (
    <>
      <Header path={path} />
      <main id="main" tabIndex={-1}>
        {path === "/" ? (
          <>
            <Hero />
            <About />
            <Skills />
            <Featured />
            <OpenSource />
            <section className="wrap block brief" id="experience">
              <h2>Experience</h2>
              <div>
                <p>
                  Alongside engineering, I’ve worked in{" "}
                  <a href="/experience/#additional">
                    administration and business operations
                  </a>
                  . I also lead teams, speak at community events and{" "}
                  <a href="/experience/#leadership">facilitate AI workshops</a>.
                </p>
                <a href="/experience/">
                  View experience <ArrowUpRight />
                </a>
              </div>
            </section>
          </>
        ) : path === "/work/" ? (
          <Archive />
        ) : path === "/open-source/" ? (
          <OpenSource full />
        ) : path === "/experience/" ? (
          <Profile />
        ) : project ? (
          <Study p={project} />
        ) : (
          <section className="wrap block">
            <h1>Page not found</h1>
            <a href="/">Return home</a>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
