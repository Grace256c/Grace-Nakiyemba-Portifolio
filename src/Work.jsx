import { useState } from "react";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import { projects, filterProjects } from "./projects";
/** @param {{items: typeof projects, Heading?: "h2"|"h3"}} props */
export function WorkList({ items, Heading = "h3" }) {
  return items.map((p) => (
    <article key={p.slug}>
      <a className="entry" href={"/work/" + p.slug + "/"}>
        <div className={"preview " + p.slug}>
          <img src={"/" + p.image + ".webp"} alt="" loading="lazy" />
        </div>
        <div>
          <small>{p.stack}</small>
          <Heading>{p.name}</Heading>
          <p>{p.summary}</p>
        </div>
        <ArrowUpRight />
      </a>
    </article>
  ));
}
export function Archive() {
  const [q, query] = useState(""),
    [area, choose] = useState("");
  const results = filterProjects(q, area);
  return (
    <section className="wrap">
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
        <button className="pill" type="reset">
          Reset
        </button>
      </form>
      <p role="status">
        {results.length
          ? results.length + (results.length === 1 ? " project" : " projects")
          : "No matches. Try another keyword or reset the filters."}
      </p>
      <WorkList Heading="h2" items={results} />
    </section>
  );
}
export function Study({ p }) {
  return (
    <section className="wrap study">
      <a href="/work/">
        <ArrowLeft /> All projects
      </a>
      <h1>{p.name}</h1>
      <p className="lead">{p.summary}</p>
      <strong>{p.stack}</strong>
      <p>{p.status}</p>
      <div className="actions">
        {p.repo && (
          <a className="pill solid" href={"https://github.com/" + p.repo}>
            GitHub <ArrowUpRight />
          </a>
        )}
        {p.demo && (
          <a className="pill" href={"https://" + p.demo + "/"}>
            {p.slug === "nyondo" ? "Sign-in page" : "Visit project"}{" "}
            <ArrowUpRight />
          </a>
        )}
      </div>
      <div className="capture">
        <img
          src={"/" + p.image + ".webp"}
          alt={p.alt}
          width={p.size[0]}
          height={p.size[1]}
        />
      </div>
      {[
        ["My contribution", p.role],
        ["Architecture and trade-offs", p.design],
        ["Validation and limits", p.quality],
      ].map(([title, text]) => (
        <div className="row" key={title}>
          <h2>{title}</h2>
          <div>
            <p>{text}</p>
            {text === p.role && p.commit && (
              <a
                className="line"
                href={"https://github.com/" + p.repo + "/commit/" + p.commit}
              >
                View commit <ArrowUpRight />
              </a>
            )}
          </div>
        </div>
      ))}
      <a className="line" href="/work/">
        Explore all projects <ArrowUpRight />
      </a>
    </section>
  );
}
