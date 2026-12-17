import Hero from "@/components/Hero";
import { SiteControls } from "@/components/SiteControls";
import { UnderwaterEnvironment } from "@/components/UnderwaterEnvironment";
import { ResearchSection } from "@/components/ResearchSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { AboutSection } from "@/components/AboutSection";
import { PersonalCorner } from "@/components/PersonalCorner";
import { BubbleMunch } from "@/components/BubbleMunch";
import { ContactSection } from "@/components/ContactSection";
import { personal } from "@/content/portfolio";

export default function Home() {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: personal.name,
    jobTitle: personal.position,
    worksFor: { "@type": "Organization", name: personal.organization },
    sameAs: [
      personal.profiles.github,
      personal.profiles.linkedin,
      personal.profiles.orcid,
      personal.profiles.scholar,
    ].filter(Boolean),
    ...(personal.siteUrl ? { url: personal.siteUrl } : {}),
  };
  return (
    <SiteControls>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(person).replace(/</g, "\\u003c"),
        }}
      />
      <UnderwaterEnvironment />
      <main id="main">
        <Hero />
        <div className="surface-divider" aria-hidden="true">
          <svg viewBox="0 0 1440 55" preserveAspectRatio="none">
            <path d="M0 25C300 -35 700 90 1440 15" />
          </svg>
          <span>↓</span>
        </div>
        <ResearchSection />
        <ProjectsSection />
        <AboutSection />
        <PersonalCorner />
        <BubbleMunch />
      </main>
      <div className="depth-transition" aria-hidden="true" />
      <ContactSection />
    </SiteControls>
  );
}
