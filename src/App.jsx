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
  const [hash, setHash] = useState("");
  useEffect(() => {
    const sync = () => setHash(window.location.hash);
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  const sections = {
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
            I develop reliable software systems and intelligent digital
            solutions, combining technical expertise, thoughtful problem-solving
            and a commitment to building functional, maintainable products.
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
          My professional background spans software engineering, artificial
          intelligence and open-source development. I build full-stack
          applications and backend systems with an emphasis on reliability,
          maintainability and thoughtful user experiences.
        </p>
        <p>
          Leading project teams and facilitating technical discussions have
          shaped how I work with others. I listen to different perspectives,
          explain trade-offs and help teams agree on practical solutions.
        </p>
        <p>
          My professional interests extend to blockchain, Web3, cloud computing,
          cybersecurity and data analytics.
        </p>
      </div>
    </section>
  );
}
function Footer() {
  return (
    <footer id="contact">
      <div className="wrap">
        <div className="closing">
          <div className="invitation">
            <h2>Let’s connect.</h2>
            <p>
              I’m open to remote software engineering roles and international
              collaborations. If you have a project in mind, I’d love to hear
              about it.
            </p>
            <div className="reach">
              <Contact resume={resume} />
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
            <a href="mailto:gracenakiyemba256@gmail.com">
              gracenakiyemba256@gmail.com
            </a>
            <Social />
          </div>
        </div>
        <div className="signature">
          <div className="identity">
            <img
              src="/icons/180.png"
              alt=""
              width="54"
              height="54"
              loading="lazy"
            />
            <div>
              Grace Nakiyemba<small>Software &amp; AI Engineer</small>
            </div>
          </div>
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
            <Featured />
            <OpenSource />
            <section className="wrap block brief" id="experience">
              <h2>Experience</h2>
              <div>
                <p>
                  My experience spans independent software projects, a Python
                  internship at Codveda Technologies and technical facilitation
                  with Women Ascension.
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
