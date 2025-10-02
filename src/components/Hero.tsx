"use client";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* pastel sky gradient */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_0%,oklch(0.96_0.03_140)_0%,transparent_35%),radial-gradient(circle_at_80%_0%,oklch(0.92_0.06_230)_0%,transparent_40%),linear-gradient(to_bottom,oklch(0.99_0.004_120),oklch(1_0_0))]" />

      {/* drifting clouds */}
      <motion.div
        className="absolute -top-6 left-6 h-32 w-64 rounded-full bg-secondary blur-2xl opacity-70"
        animate={{ x: [0, 20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-10 right-8 h-28 w-52 rounded-full bg-accent blur-2xl opacity-60"
        animate={{ x: [0, -16, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="max-w-5xl mx-auto px-6 sm:px-8 py-16 sm:py-24">
        <div className="flex items-start gap-6">
          <div className="h-14 w-14 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground font-semibold">
            AH
          </div>
          <div className="space-y-4">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight"> 
              Atika H Ainun
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl">
              Developer · Web, Mobile, and ML/HCI. I build playful, human-centered apps with crisp performance and tidy UX.
            </p>
            <div className="flex gap-3">
              <Button className="bg-primary text-primary-foreground hover:opacity-90">
                Get in touch
              </Button>
              <a href="#play" className="underline text-primary hover:text-accent">Play a mini-demo</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  ); 
}
