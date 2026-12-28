import { awardFor } from "./awards";
import { SocialLink } from "./SocialLink";
import { useState } from "react";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import { projects, filterProjects, url, featured } from "./projects";
import { Film, FilmNotes } from "./Film";
import films from "./films.json";
export function Featured() {
  return (
    <section id="work" className="wrap block">
      <h2>Featured Projects</h2>
      <div className="selection">
        {featured.map((p) => (
          <article className="feature" key={p.slug}>
            <Film slug={p.slug} lazy />
            <div className="caption">
              <h3>{p.name}</h3>
              <p>{p.summary}</p>
              <div>
                <a href={url(p)} aria-label={"View Case Study for " + p.name}>
                  View Case Study <ArrowUpRight />
                </a>
                {p.demo && (
                  <a href={"https://" + p.demo + "/"}>
                    Live Demo <ArrowUpRight />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
      <a className="all" href="/work/">
        View All Projects <ArrowUpRight />
      </a>
    </section>
  );
}
export function Archive() {
  const [q, query] = useState(""),
    [area, choose] = useState("");
  const results = filterProjects(q, area);
  return (
    <section className="wrap block">
      <h1>Projects</h1>
      <form
        className="filters"
        onSubmit={(e) => e.preventDefault()}
        onReset={() => {
          query("");
          choose("");
        }}
      >
        <label>
          Search projects
          <input
            type="search"
            placeholder="Name, technology or keyword"
            value={q}
            onChange={(e) => query(e.target.value)}
          />
        </label>
        <label>
          Category
          <select value={area} onChange={(e) => choose(e.target.value)}>
            <option value="">All categories</option>
            {[...new Set(projects.flatMap((p) => p.areas))].map((a) => (
              <option key={a} value={a}>
                {a === "AI"
                  ? "Applied AI"
                  : a === "Web"
                    ? "Web development"
                    : a === "Telecom"
                      ? "Telecommunications"
                      : a === "Backend"
                        ? "Backend engineering"
                        : a}
              </option>
            ))}
          </select>
        </label>
        <button className="button outline" type="reset">
          Reset
        </button>
      </form>
      <p role="status">
        {results.length
          ? results.length + (results.length === 1 ? " project" : " projects")
          : "No matches. Try another keyword or reset the filters."}
      </p>
      {results.map((p) => (
        <article key={p.slug}>
          <a href={url(p)} className="entry">
            <div className="listing">
              {films[p.slug] && (
                <img
                  src={"/media/" + p.slug + "-thumb.webp"}
                  width="128"
                  height="72"
                  loading="lazy"
                  alt=""
                />
              )}
              <h2>{p.name}</h2>
            </div>
            <div>{p.summary}</div>
            <ArrowUpRight />
          </a>
        </article>
      ))}
    </section>
  );
}
export function Study({ p }) {
  const honour = awardFor(p.slug);
  let next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <article className="wrap block study">
      <a href="/work/">
        <ArrowLeft /> Back to Projects
      </a>
      <h1>{p.name}</h1>
      <p className="lead">{p.summary}</p>
      <p>{p.status}</p>
      {honour && <p>Team recognition · {honour}</p>}
      <div className="actions">
        {p.repo && (
          <SocialLink href={"https://github.com/" + p.repo} label="GitHub" />
        )}
        {p.demo && (
          <a href={"https://" + p.demo + "/"}>
            {p.slug === "nyondo" ? "Sign-in page" : "Visit project"}{" "}
            <ArrowUpRight />
          </a>
        )}
      </div>
      {films[p.slug] ? (
        <>
          <Film slug={p.slug} />
          <FilmNotes slug={p.slug} />
        </>
      ) : (
        p.image && (
          <div className="capture">
            <img
              src={"/" + p.image + ".webp"}
              width={p.size[0]}
              height={p.size[1]}
              alt={p.alt}
            />
          </div>
        )
      )}
      <section className="row">
        <h2>My contribution</h2>
        <div>
          <p>{p.role}</p>
          {p.commit && (
            <a href={"https://github.com/" + p.repo + "/commit/" + p.commit}>
              View commit <ArrowUpRight />
            </a>
          )}
        </div>
      </section>
      <details className="topic">
        <summary>Architecture and decisions</summary>
        <strong>{p.stack}</strong>
        <p>{p.design}</p>
      </details>
      <details className="topic">
        <summary>Testing and outcomes</summary>
        <p>{p.quality}</p>
      </details>{" "}
      <a href={url(next)}>
        Next project · {next.name} <ArrowUpRight />
      </a>
    </article>
  );
}
