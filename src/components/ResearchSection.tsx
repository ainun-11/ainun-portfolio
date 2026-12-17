import { interests } from "@/content/portfolio";

export function ResearchSection() {
  return (
    <section id="research" className="research-section section-wrap" aria-labelledby="research-title">
      <div className="section-heading">
        <h2 id="research-title">Beneath my <em>curiosity.</em></h2>
        <p>People first. <br />Technology in context.</p>
      </div>
      <div className="interest-list" aria-label="Research interests">
        {interests.map((interest, index) => (
          <span key={interest} className={`interest interest-${index}`}>{interest}</span>
        ))}
      </div>
    </section>
  );
}

