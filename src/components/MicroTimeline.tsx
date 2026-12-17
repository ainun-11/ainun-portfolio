"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function MicroTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);

  const steps = [
    { title: "2019–21", text: "PHP/MySQL classics (Café, DermaCore)" },
    { title: "2022–23", text: "Flutter apps & UI components" },
    { title: "2024–25", text: "Next.js full-stack + Node realtime" },
    { title: "Now", text: "Thesis — ML/HCI, model-in-the-loop UX" },
  ];

  return (
    <section ref={ref} className="max-w-5xl mx-auto px-6 sm:px-8 py-14">
      <h2 className="text-xl sm:text-2xl font-semibold mb-6">Journey</h2>
      <div className="relative">
        <motion.div
          style={{ y }}
          className="absolute left-4 top-0 bottom-0 w-0.5 bg-border"
        />
        <ul className="space-y-6 pl-10">
          {steps.map((s, i) => (
            <li key={i} className="relative">
              <span className="absolute -left-6 top-1.5 h-3.5 w-3.5 rounded-full bg-primary" />
              <p className="text-sm font-medium">{s.title}</p>
              <p className="text-sm text-muted-foreground">{s.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
