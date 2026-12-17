"use client";
import { useState } from "react";

const SKILLS = [
  "Next.js",
  "Tailwind",
  "NestJS",
  "Prisma",
  "PostgreSQL",
  "Flutter",
  "Socket.IO",
  "R",
  "Python",
  "HCI",
  "A/B Testing",
];

export default function SkillGacha() {
  const [skill, setSkill] = useState("Click for a random skill");
  return (
    <div className="rounded-2xl border border-border bg-card p-5 flex items-center justify-between gap-4">
      <span className="text-sm text-muted-foreground">{skill}</span>
      <button
        onClick={() =>
          setSkill(SKILLS[Math.floor(Math.random() * SKILLS.length)])
        }
        className="px-3 py-2 rounded-full bg-primary text-primary-foreground text-sm hover:opacity-90"
      >
        Roll ✨
      </button>
    </div>
  );
}
