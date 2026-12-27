import { useState, useRef } from "react";
import {
  ArrowUpRight,
  ArrowDown,
  Menu,
  X,
  MapPin,
  ArrowRight,
} from "lucide-react";
import { Contact } from "./Contact";
import portrait from "./assets/Grace.jpeg";
import { projects } from "./projects";
import { Archive, Study, WorkList } from "./Work";
import { Profile, OpenSource } from "./Profile";
const links = [
  ["/", "Home"],
  ["/work/", "Work"],
  ["/#open-source", "Open Source"],
  ["/#experience", "Experience"],
  ["/#about", "About"],
];
const path = location.pathname.replace(/\/$/, "");
const project = projects.find((p) => path === "/work/" + p.slug);
function Header() {
  const [open, set] = useState(false),
    toggle = useRef(null);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          set(false);
          toggle.current.focus();
        }
      }}
    >
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="wrap top">
        <a className="mark" aria-label="GN — Grace Nakiyemba home" href="/">
          G<i>N</i>
        </a>
        <button
          className="toggle"
          ref={toggle}
          aria-label="Navigation"
          aria-expanded={open}
          aria-controls="links"
          onClick={() => set(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="links" className={open ? "open" : ""}>
          {links.map(([href, title]) => (
            <a
              key={href}
              href={href}
              aria-current={
                href === (path ? "/work/" : "/") ? "page" : undefined
              }
              onClick={() => set(false)}
            >
              {title}
            </a>
          ))}
        </nav>
        <a href="/#contact" className="pill">
          Get in touch <ArrowUpRight />
        </a>
      </div>
    </header>
  );
}
function Hero() {
  return (
    <section className="hero wrap">
      <div>
        <div className="role">Software &amp; AI Engineer</div>
        <h1>
          Grace <br />
          Nakiyemba<span>.</span>
        </h1>
        <p>
          I build backend systems and AI applications for East Africa, from
          legal guidance on basic phones to network incident response.
        </p>
        <div className="actions">
          <a className="pill solid" href="#work">
            Selected work <ArrowDown />
          </a>
          <a className="line" href="/Grace_Nakiyemba_Resume.pdf">
            View résumé <ArrowUpRight />
          </a>
        </div>
      </div>
      <figure>
        <div className="arch">
          <img src={portrait} alt="Grace Nakiyemba" fetchPriority="high" />
          <svg
            className="sprig"
            aria-hidden="true"
            viewBox="0 0 150 210"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <path d="M6 209 Q85 158 99 38" />
            {[
              [36, 184, -29, 1],
              [55, 159, 56, 0.86],
              [66, 139, -30, 0.91],
              [77, 116, 46, 0.87],
              [84, 93, -28, 0.8],
              [92, 70, 38, 0.69],
              [97, 49, 3, 0.58],
            ].map(([x, y, r, s]) => (
              <g
                key={y}
                transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}
              >
                <path fill="var(--paper)" d="M0 0Q-26-33 4-78Q20-30 0 0Z" />
                <path d="M0 0Q-4-41 4-78" />
              </g>
            ))}
          </svg>
        </div>
        <figcaption>
          <MapPin /> Kampala, Uganda
        </figcaption>
      </figure>
    </section>
  );
}
function Home() {
  return (
    <>
      <Hero />
      <section id="work" className="panel">
        <div className="wrap">
          <div className="heading">
            <h2>Selected work</h2>
            <a className="line" href="/work/">
              All projects <ArrowRight />
            </a>
          </div>
          <WorkList items={projects.slice(0, 4)} />
        </div>
      </section>
      <OpenSource />
      <Profile />
    </>
  );
}
export default function App() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1}>
        {!path ? (
          <Home />
        ) : path === "/work" ? (
          <Archive />
        ) : project ? (
          <Study p={project} />
        ) : (
          <section className="wrap">
            <h1>Page unavailable</h1>
            <a href="/">Return home</a>
          </section>
        )}
      </main>
      <footer id="contact">
        <div className="wrap">
          <h2>Get in touch</h2>
          <a className="email" href="mailto:gracenakiyemba256@gmail.com">
            gracenakiyemba256@gmail.com <ArrowUpRight />
          </a>
          <Contact />
          <div className="bottom">
            <span>© {new Date().getFullYear()} Grace Nakiyemba</span>
            <a href="https://github.com/Grace256c">GitHub ↗</a>
            <a href="/Grace_Nakiyemba_Resume.pdf">Résumé (PDF) ↗</a>
            <a href="#main">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </>
  );
}
