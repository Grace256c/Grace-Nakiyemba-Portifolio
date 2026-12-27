import { useState } from "react";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import { projects, filterProjects, url } from "./projects";
import { Film, FilmNotes } from "./Film";
import films from "./films.json";
export function Featured() {
  return (
    <section id="work" className="wrap block">
      <div className="heading">
        <h2>Selected work</h2>
        <a href="/work/">
          All projects <ArrowUpRight />
        </a>
      </div>
      {projects.slice(0, 5).map((p, i) => (
        <article key={p.slug} className={"feature f" + i}>
          <Film slug={p.slug} preview />
          <div>
            <small>
              0{i + 1} /{" "}
              {
                [
                  "Legal AI",
                  "Digital heritage",
                  "Education",
                  "Network operations",
                  "Health technology",
                ][i]
              }
            </small>
            <h3>{p.name}</h3>
            <p>{p.summary}</p>
            <a href={url(p)}>
              View case study <ArrowUpRight />
            </a>
          </div>
        </article>
      ))}
    </section>
  );
}
export function Archive() {
  const [q, query] = useState(""),
    [area, choose] = useState("");
  const results = filterProjects(q, area);
  return (
    <section className="wrap block">
      <h1>Work archive</h1>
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
          Discipline
          <select value={area} onChange={(e) => choose(e.target.value)}>
            <option value="">All disciplines</option>
            {[...new Set(projects.flatMap((p) => p.areas))].map((a) => (
              <option key={a}>{a}</option>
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
            <h2>{p.name}</h2>
            <div>
              {p.summary}
              <p>{p.stack}</p>
            </div>
            <ArrowUpRight />
          </a>
        </article>
      ))}
    </section>
  );
}
export function Study({ p }) {
  let next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <article className="wrap block study">
      <a href="/work/">
        <ArrowLeft /> Work archive
      </a>
      <h1>{p.name}</h1>
      <p className="lead">{p.summary}</p>
      <p>{p.status}</p>
      <strong>{p.stack}</strong>
      <div className="actions">
        {p.repo && (
          <a href={"https://github.com/" + p.repo}>
            GitHub <ArrowUpRight />
          </a>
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
      {[
        ["My contribution", p.role],
        ["Design decisions", p.design],
        ["Quality and outcomes", p.quality],
      ].map(([title, text], i) => (
        <section className="row" key={title}>
          <h2>{title}</h2>
          <div>
            <p>{text}</p>
            {i === 0 && p.commit && (
              <a href={"https://github.com/" + p.repo + "/commit/" + p.commit}>
                View commit <ArrowUpRight />
              </a>
            )}
          </div>
        </section>
      ))}
      <a href={url(next)}>
        Next project · {next.name} <ArrowUpRight />
      </a>
    </article>
  );
}
