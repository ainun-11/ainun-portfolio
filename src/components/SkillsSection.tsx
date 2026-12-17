"use client";
import { useRef } from "react";
import { useSceneActive } from "./useSceneActive";
import Image from "next/image";
import { PanelsTopLeft, MousePointer2, Shapes } from "lucide-react";
import { skills } from "@/content/portfolio";
import icons from "@/content/technology-icons.json";
const logoPaths: Record<string, string> = icons;
export function SkillsSection() {
  const root = useRef<HTMLElement>(null),
    active = useSceneActive(root);
  return (
    <section
      ref={root}
      data-active={active}
      className="skills-section section-wrap"
      aria-labelledby="skills-title"
    >
      <div className="skills-intro">
        <h2 id="skills-title">
          Tools for <em>making.</em>
        </h2>
      </div>
      <div className="skills-grid">
        {skills.map((group) => (
          <div className="skill-group" key={group.title}>
            <h3>{group.title}</h3>
            <ul>
              {group.items.map((item) => (
                <li key={item}>
                  {logoPaths[item] ? (
                    <Image
                      src={logoPaths[item]}
                      alt=""
                      width={24}
                      height={24}
                    />
                  ) : item === "UI/UX Design" ? (
                    <PanelsTopLeft aria-hidden="true" />
                  ) : item === "Interaction Design" ? (
                    <MousePointer2 aria-hidden="true" />
                  ) : (
                    <Shapes aria-hidden="true" />
                  )}
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
