import { ArrowUpRight } from "lucide-react";
import { experience } from "@/content/portfolio";

export function AboutSection() {
  return (
    <section id="about" className="about-section section-wrap" aria-labelledby="about-title">
      <div className="journey-heading">
        <p className="eyebrow">Academic &amp; professional journey</p>
        <h2 id="about-title">Where I&apos;ve been,<br /><em>where I&apos;m going.</em></h2>
        <p>Research, study, and design, sometimes alongside one another.</p>
      </div>
      <ol className="journey-timeline">
        {experience.map((item) => (
          <li className="experience" data-active={Boolean(item.current)} key={item.role}>
            <span className="experience-dot" aria-hidden="true" />
            <div>
              <p className="experience-period">{item.period}</p>
              <h3>{item.role}</h3>
              {item.organization && <p className="journey-organization">
                {item.url ? <a className="studio-link" href={item.url} target="_blank" rel="noopener noreferrer">{item.organization}<ArrowUpRight size={16} aria-hidden="true" /></a> : item.organization}
              </p>}
              {item.description && <p className="journey-description">{item.description}</p>}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
