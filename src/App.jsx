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
  ["/experience/", "Experience"],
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
          <h1>Grace Nakiyemba</h1>
          <div className="role">Software &amp; AI Engineer</div>
          <p>
            I build full-stack applications, design APIs and bring AI into
            products people can use, from a browser to a basic phone.
          </p>
          <div className="actions">
            <a className="button" href="#work">
              Explore Work <ArrowDown />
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
            srcSet="/portrait-small.webp 500w, /portrait-mid.webp 760w, /portrait.webp 1200w"
            sizes="(max-width:700px) 88vw, 38vw"
            alt="Grace Nakiyemba wearing glasses and a black polo shirt"
            fetchPriority="high"
            width="1200"
            height="1630"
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
          I work across the interface, the API and the data behind it. On Sauti
          Yo, I built the search pipeline that connects a question in everyday
          language to a passage of law.
        </p>
        <p>
          I also write regression tests, review releases and help other
          contributors reproduce the problems I’m fixing.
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
