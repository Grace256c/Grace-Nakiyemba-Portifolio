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
export function OpenSource() {
  return (
    <section className="dark" id="open-source">
      <div className="wrap">
        <h2>Open source</h2>
        <p className="lead">
          I contribute to{" "}
          <a href="https://opendataensemble.org/">Open Data Ensemble</a>,
          working across data collection, synchronisation and release testing.
        </p>
        <p>Selected pull requests · Status on 27 December 2026</p>
        {prs.map(([id, area, what, open]) => (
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
            <strong>{area}</strong>
            <span>{what}</span>
            <small>
              {open ? "Open" : "Merged"} · #{id}
            </small>
            <ArrowUpRight />
          </a>
        ))}
        <a
          className="line"
          href="https://github.com/OpenDataEnsemble/ode/actions/runs/51952916469/job/160628695593"
        >
          Passing CLI checks for #1185 <ArrowUpRight />
        </a>
        <p>
          <a href="https://github.com/OpenDataEnsemble/ode/issues/1049">
            Issue #1049
          </a>{" "}
          ·{" "}
          <a href="https://github.com/OpenDataEnsemble/ode/pull/1097#pullrequestreview-6437759915">
            Formplayer review
          </a>
        </p>
      </div>
    </section>
  );
}
export function Profile() {
  return (
    <div className="wrap bio">
      <section id="experience">
        <h2>Experience</h2>
        <div className="row">
          <h3>Software engineering</h3>
          <p>
            On <a href="/work/netsage/">NetSage</a>, I connected simulated
            network events to the incident backend. On{" "}
            <a href="/work/sauti-yo/">Sauti Yo</a>, I took legal documents from
            PDF ingestion through retrieval to the guidance people read on
            screen.
          </p>
        </div>
        <div className="row">
          <h3>Community Council</h3>
          <p>
            On 2 December 2026, I facilitated the Open Data Ensemble Community
            Council session <em>Building a More Connected ODE Ecosystem</em>.
          </p>
        </div>
        <div id="recognition" className="row">
          <h3>Recognition</h3>
          <p>
            My hackathon wins include Africa’s Talking Women in Tech and Code
            Queen. <a href="/work/amanicare/">AmaniCare</a>, a women’s health
            project for basic phones, earned first place.
          </p>
        </div>
      </section>
      <section id="about" className="row">
        <h2>About me</h2>
        <p>
          I’m Grace, a software engineer based in Kampala, Uganda. I work mainly
          in Python, Django, FastAPI and React. I’m particularly interested in
          what happens when someone has a short USSD session to describe a
          problem that takes several pages of legislation to explain.
        </p>
      </section>
    </div>
  );
}
