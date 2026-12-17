import Image from "next/image";
import { ArrowDown, FileText } from "lucide-react";
import { personal } from "@/content/portfolio";
import { Bubble } from "./Ocean";
import { SocialLinks } from "./SocialLinks";

export default function Hero() {
  const nameParts = personal.name.split(" ");
  const lastName = nameParts.pop();
  return (
    <section
      id="home"
      className="hero section-wrap"
      aria-labelledby="hero-title"
    >
      <div className="hero-copy">
        <p className="eyebrow">
          <span className="little-star"></span> A personal universe, beneath
          the surface
        </p>
        <h1 id="hero-title">
          {nameParts.join(" ")}
          <br />
          <em>{lastName}.</em>
        </h1>
        <p className="hero-identity">{personal.identity}</p>
        <p className="hero-intro">{personal.introduction}</p>
        <p className="current-role">
          <span />
          {personal.position} at <a href={personal.organizationUrl} target="_blank" rel="noopener noreferrer">{personal.organization}</a>
        </p>
        <SocialLinks />
        {personal.profiles.cv && <div className="hero-actions">
            <a
              className="text-link"
              href={personal.profiles.cv}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FileText size={17} /> View my CV
            </a>
        </div>}
      </div>
      <div className="hero-art">
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
        <span className="art-sparkle art-sparkle-one" aria-hidden="true">
          
        </span>
        <span className="art-sparkle art-sparkle-two" aria-hidden="true">
          
        </span>
        <div className="mascot-float">
          <Image
            src={personal.assets.emptyBubble}
            alt="An iridescent pixel-art bubble surrounded by smaller bubbles"
            width={1280}
            height={1280}
            priority
            sizes="(max-width: 700px) 85vw, 48vw"
          />
        </div>
        <Bubble className="hero-bubble-one" />
        <Bubble className="hero-bubble-two" />
        <span className="hero-art-note">
          A little curiosity goes a long way.
        </span>
      </div>
      <div className="hero-bottom">
        <a href="#research">
          <span className="scroll-circle">
            <ArrowDown size={16} />
          </span>{" "}
          A little deeper
        </a>
      </div>
    </section>
  );
}
