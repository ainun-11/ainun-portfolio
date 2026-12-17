import { interests, research, researchExperiences } from "@/content/portfolio";

export function ResearchSection() {
  return (
    <section id="research" className="research-section section-wrap" aria-labelledby="research-title">
      <div className="section-heading">
        <h2 id="research-title">Beneath my <em>curiosity.</em></h2>
        <p>People first.<br />Technology in context.</p>
      </div>
      <div className="research-identity">
        <div className="research-question">
          <p className="eyebrow">A question at the center</p>
          <p>{research.question}</p>
        </div>
        <div className="research-introduction">
          <h3>{research.area}</h3>
          <p>{research.introduction}</p>
        </div>
      </div>
      <ol className="research-areas" aria-label="Interconnected research interests">
        {research.areas.map((area, index) => (
          <li key={area.title}>
            <span className="research-area-marker" aria-hidden="true">0{index + 1}</span>
            <h3>{area.title}</h3>
            {area.emerging && <p className="research-emerging">Emerging research interest</p>}
            <p>{area.description}</p>
          </li>
        ))}
      </ol>
      <div className="related-interests">
        <h3 className="eyebrow">Related interdisciplinary interests</h3>
        <ul className="interest-list">
          {interests.map((interest, index) => (
            <li key={interest} className={`interest interest-${index}`}>{interest}</li>
          ))}
        </ul>
      </div>
      <section className="research-experience" aria-labelledby="research-experience-title">
        <div className="research-subheading">
          <p className="eyebrow">Inquiry in practice</p>
          <h3 id="research-experience-title">Research experience.</h3>
        </div>
        <div className="research-experience-list">
          {researchExperiences.map((item) => (
            <article className="research-entry" key={item.title}>
              <div className="research-entry-meta">
                <p>{item.period}</p>
                {item.context && <p>{item.context}</p>}
              </div>
              <div className="research-entry-copy">
                <h4>{item.title}</h4>
                <p>{item.description}</p>
                {item.thesisTitle && <p className="thesis-title"><span>Thesis title:</span> <cite>{item.thesisTitle}</cite></p>}
                {item.focus && <p>{item.focus}</p>}
                {item.status && <p className="research-status">{item.status}</p>}
              </div>
            </article>
          ))}
        </div>
      </section>
      <aside className="research-directions" aria-labelledby="research-directions-title">
        <div>
          <p className="eyebrow">Looking ahead</p>
          <h3 id="research-directions-title">Questions I am exploring.</h3>
        </div>
        <p>{research.directions}</p>
      </aside>
    </section>
  );
}
