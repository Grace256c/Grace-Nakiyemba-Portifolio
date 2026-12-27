import { Reel } from "./Film";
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
  ["/work/", "Work"],
  ["/open-source/", "Open Source"],
  ["/#experience", "Experience"],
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
              aria-current={path === href ? "page" : undefined}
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
          <div className="role">Software &amp; AI Engineer</div>
          <h1>
            Grace <br />
            Nakiyemba<span>.</span>
          </h1>
          <p>
            I build full-stack software, from the APIs that connect services to
            the AI features and interfaces people use every day.
          </p>
          <div className="actions">
            <a className="button" href="#work">
              View work <ArrowDown />
            </a>
            <a href={resume}>
              View résumé <ArrowUpRight />
            </a>
          </div>
        </div>
        <div className="portrait">
          <img
            src="/portrait.webp"
            srcSet="/portrait-small.webp 500w, /portrait-mid.webp 760w, /portrait.webp 1200w"
            sizes="(max-width:700px) 88vw, 38vw"
            alt="Grace Nakiyemba wearing glasses and a black polo shirt"
            fetchPriority="high"
            width="1200"
            height="1630"
          />
          <Reel />
        </div>
        <div className="rail">
          <span>Open to remote roles and international collaboration</span>
          <Social />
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
        <p className="lead">
          I’m Grace, a software engineer who likes working on both sides of an
          interface.
        </p>
        <p>
          On Sauti Yo, I built a search pipeline that connects everyday
          questions to passages in legal documents. On NetSage, I worked on the
          APIs that help an operator trace a network incident.
        </p>
        <p>
          I also contribute to Open Data Ensemble. Reviewing a release, writing
          a regression test and explaining a fix to another contributor are all
          part of how I work.
        </p>
        <a href="#expertise">
          Explore my expertise <ArrowDown />
        </a>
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
            <p>
              Have an engineering role or a project in mind? I’d like to hear
              about the team and the problem you’re working on.
            </p>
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
          <a href="/work/">Work</a>
          <a href="/open-source/">Open source</a>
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
            <Profile />
          </>
        ) : path === "/work/" ? (
          <Archive />
        ) : path === "/open-source/" ? (
          <OpenSource full />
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
