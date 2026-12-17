"use client";
import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { projects, personal, type Project } from "@/content/portfolio";
import { WorldArt, type WorldObject } from "./WorldArt";

const categories = ["All", "Design", "Development"] as const;
const objects: Record<Project["motif"], WorldObject> = {
  care: "shield", studio: "ledger", journal: "notebook", draw: "sketchbook", travel: "suitcase",
};

function ProjectCard({ project }: { project: Project }) {
  const destination = project.official || project.github;
  return (
    <article className={`project-card project-${project.motif}`} data-linked={Boolean(destination)}>
      <div className="project-cover">
        {project.cover ? (
          <Image src={project.cover} alt={project.coverAlt || project.title} fill sizes="(max-width: 650px) 90vw, 45vw" />
        ) : (
          <div className="project-placeholder" aria-hidden="true"><div className="project-symbol"><WorldArt kind={objects[project.motif]} /></div></div>
        )}
      </div>
      <div className="project-text">
        <div className="project-labels">
          <p className="eyebrow">{project.categories.join(" & ")}</p>
          {project.status && <span className="status-pill" data-active="true"><i />{project.status}</span>}
        </div>
        <h3>{destination ? <a className="project-primary" href={destination} target="_blank" rel="noopener noreferrer">{project.title}<ArrowUpRight size={22} /></a> : project.title}</h3>
        {project.organization && <p className="project-role">{project.role && `${project.role} · `}<a href={personal.organizationUrl} target="_blank" rel="noopener noreferrer">{project.organization}</a></p>}
        <p>{project.description}</p>
        {project.contribution && <p className="project-contribution"><strong>My contribution:</strong> {project.contribution}</p>}
        {destination && <div className="project-links">
          {([["GitHub", project.github], ["Official repository", project.official], ["Google Play", project.live]] as const).filter(([, href]) => href).map(([label, href]) => (
            <a key={label} className="text-link" href={href} target="_blank" rel="noopener noreferrer">{label}<ArrowUpRight size={15} /></a>
          ))}
        </div>}
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const [category, setCategory] = useState<(typeof categories)[number]>("All");
  const featured = projects.filter((project) => project.featured);
  const visible = featured.filter((project) => category === "All" || project.categories.includes(category));
  return (
    <section id="projects" className="projects-section section-wrap" aria-labelledby="projects-title">
      <div className="section-heading">
        <h2 id="projects-title">Selected <em>work.</em></h2>
        <p>Selected projects in product design and development.</p>
      </div>
      <div className="project-filters" role="group" aria-label="Filter projects">
        {categories.map((item) => <button key={item} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}{item === "All" && <span>{String(featured.length).padStart(2, "0")}</span>}</button>)}
      </div>
      <p className="sr-only" role="status">{visible.length} projects shown</p>
      <div className="projects-grid" data-count={visible.length}>
        {visible.map((project) => <ProjectCard key={project.slug} project={project} />)}
      </div>
    </section>
  );
}

