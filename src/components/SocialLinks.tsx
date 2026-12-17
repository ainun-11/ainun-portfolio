import { Github, Linkedin, FileText, GraduationCap } from "lucide-react";
import { personal } from "@/content/portfolio";

export function SocialLinks({ footer = false }: { footer?: boolean }) {
  const p = personal.profiles;
  const links = [
    { name: "GitHub", href: p.github, icon: <Github /> },
    { name: "LinkedIn", href: p.linkedin, icon: <Linkedin /> },
    { name: "Google Scholar", href: p.scholar, icon: <GraduationCap /> },
    { name: "CV", href: p.cv, icon: <FileText /> },
  ].filter((link) => link.href);
  return (
    <div
      className={`social-links ${footer ? "social-footer" : ""}`}
      aria-label="Professional profiles"
    >
      {links.map((link) => (
        <a
          key={link.name}
          href={link.href}
          aria-label={link.name}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="social-icon">{link.icon}</span>
          <span>{link.name}</span>
        </a>
      ))}
    </div>
  );
}
