import { useState, useRef } from "react";
import { ArrowUpRight, ArrowDown, ArrowUp, Menu, X } from "lucide-react";
import { Contact } from "./Contact";
import { Archive, Study, Featured } from "./Work";
import { Profile, OpenSource } from "./Profile";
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
    <a className="mark" href="/" aria-label="GN · Grace Nakiyemba home">
      G<span>N</span>
    </a>
  );
}
function Social() {
  return (
    <div className="social">
      <a href="https://www.linkedin.com/in/grace-nakiyemba/">
        LinkedIn <ArrowUpRight />
      </a>
      <a href="https://github.com/Grace256c">
        GitHub <ArrowUpRight />
      </a>
    </div>
  );
}
function Header({ path }) {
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
        <nav id="links" className={open ? "open" : ""}>
          {links.map(([href, title]) => (
            <a
              onClick={() => set(false)}
              key={href}
              aria-current={
                path === href
                  ? "page"
                  : href === "/work/" && path.startsWith(href)
                    ? "location"
                    : undefined
              }
              href={href}
            >
              {title}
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
          <h1>Grace Nakiyemba</h1>
          <div className="role">Software &amp; AI Engineer</div>
          <p>
            I build software that helps people find answers in complex
            information, from legal documents to network alerts.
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
        srcSet="/studio-small.webp 500w, /studio.webp 940w"
        sizes="(max-width:700px) 88vw, 28vw"
        width="940"
        height="1256"
        alt="Grace at a sunlit desk with a laptop"
        loading="lazy"
      />
      <div>
        <h2>About me</h2>
        <p>
          When I fix a bug, I want the next contributor to understand it. I
          document how to reproduce it, write a regression test and explain the
          trade-offs in review.
        </p>
        <p>
          I trained in Python at Refactory Academy and now study software and AI
          engineering at Turing College. As class president at Groundbreaker
          Talents, I represent my cohort in conversations with the programme
          team.
        </p>
      </div>
    </section>
  );
}
function Footer() {
  return (
    <footer id="contact">
      <div className="wrap block">
        <div className="closing">
          <div>
            <h2>Get in touch</h2>
            <p>I’m open to remote roles and international collaborations.</p>
            <a className="email" href="mailto:gracenakiyemba256@gmail.com">
              gracenakiyemba256@gmail.com <ArrowUpRight />
            </a>
          </div>
          <Contact />
        </div>
        <div className="signature">
          <div>
            Grace Nakiyemba<small>Software &amp; AI Engineer</small>
          </div>
          <Social />
          <a href={resume}>
            Résumé <ArrowUpRight />
          </a>
        </div>
        <div className="base">
          <span>© {new Date().getFullYear()} Grace Nakiyemba</span>
          <a href="/#about">About</a>
          <a href="/work/">Projects</a>
          <a href="/open-source/">Open Source</a>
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
            <Featured />
            <OpenSource />
            <section className="wrap block brief" id="experience">
              <h2>Experience</h2>
              <div>
                <p>
                  Since 2025, I’ve worked on independent and team projects in
                  Python, Django and React. My experience includes a remote
                  Python internship at Codveda Technologies and technical
                  facilitation with Women Ascension.
                </p>
                <a href="/experience/">
                  Experience and capabilities <ArrowUpRight />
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
