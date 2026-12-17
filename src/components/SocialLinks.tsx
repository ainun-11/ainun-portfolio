import { Github, Linkedin, Mail, FileText, GraduationCap } from "lucide-react";
import { personal } from "@/content/portfolio";

export function SocialLinks({ footer = false }: { footer?: boolean }) {
  const p = personal.profiles;
  const links = [
    { name: "GitHub", href: p.github, icon: <Github /> },
    { name: "LinkedIn", href: p.linkedin, icon: <Linkedin /> },
    {
      name: "ORCID",
      href: p.orcid,
      icon: <span className="orcid-icon">iD</span>,
    },
    { name: "Google Scholar", href: p.scholar, icon: <GraduationCap /> },
    { name: "CV", href: p.cv, icon: <FileText /> },
    { name: "Email", href: p.email ? `mailto:${p.email}` : "", icon: <Mail /> },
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
          target={link.name === "Email" ? undefined : "_blank"}
          rel={link.name === "Email" ? undefined : "noopener noreferrer"}
        >
          <span className="social-icon">{link.icon}</span>
          <span>{link.name}</span>
        </a>
      ))}
    </div>
  );
}
