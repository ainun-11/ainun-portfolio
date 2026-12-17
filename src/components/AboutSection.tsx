import { ArrowUpRight } from "lucide-react";
import { personal } from "@/content/portfolio";

export function AboutSection() {
  return (
    <section id="about" className="about-section section-wrap" aria-labelledby="about-title">
      <h2 id="about-title">Where I am <em>now.</em></h2>
      <article className="experience" data-active="true">
        <span className="experience-dot" />
        <div>
          <p className="experience-period">Present</p>
          <h3>{personal.position} at <a className="studio-link" href={personal.organizationUrl} target="_blank" rel="noopener noreferrer">{personal.organization}<ArrowUpRight size={18} /></a></h3>
        </div>
      </article>
    </section>
  );
}

