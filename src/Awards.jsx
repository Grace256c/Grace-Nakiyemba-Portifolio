import { ArrowUpRight } from "lucide-react";
import { mobilityAward, placements, talking, teamAwards } from "./awards";
import { projects, url } from "./projects";

function Award({ award, name, project = null, children = null }) {
  return (
    <article className="honour">
      <div>
        <h4>{name}</h4>
        <p>{award.field}</p>
      </div>
      <div className="awardOutcome">
        <strong>{placements[award.place - 1]}</strong>
        <p>{award.event}</p>
        {award.date && <small>{award.date}</small>}
        {children}
      </div>
      <div className="awardLinks">
        {project && (
          <a href={url(project)} aria-label={`View Project for ${name}`}>
            View Project <ArrowUpRight />
          </a>
        )}
        <a
          href={award.source}
          aria-label={`${project ? "Event details" : "Organizer report"} for ${name}`}
        >
          {project ? "Event details" : "Organizer report"} <ArrowUpRight />
        </a>
      </div>
    </article>
  );
}

export function Awards() {
  return (
    <>
      <p className="awardIntro">
        Six hackathon honours, including three first-place finishes. Each
        placement recognises a team I worked with.
      </p>
      <div className="awardGroup">
        <h3>{talking}</h3>
        {teamAwards.map((award) => {
          const project = projects.find((p) => p.slug === award.slug);
          return (
            <Award
              key={award.slug}
              award={award}
              name={project.name}
              project={project}
            />
          );
        })}
      </div>
      <div className="awardGroup">
        <h3>{mobilityAward.organizer}</h3>
        <Award award={mobilityAward} name={mobilityAward.name}>
          <p>
            As Scrum Master, I coordinated Team 4’s work on a web application
            for passenger safety and accessibility across different modes of
            transport.
          </p>
        </Award>
      </div>
    </>
  );
}
