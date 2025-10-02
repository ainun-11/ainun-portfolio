// src/app/page.tsx
import { Button } from "@/components/ui/button";
import Hero from "@/components/Hero";
import SkillGacha from "@/components/SkillGacha";
import MicroTimeline from "@/components/MicroTimeline";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Dreamy hero with subtle clouds/gradient */}
      <Hero />

      {/* Playful mini interaction */}
      <section
        id="play"
        className="max-w-5xl mx-auto px-6 sm:px-8 py-10 space-y-6"
      >
        <h2 className="text-xl sm:text-2xl font-semibold">Play</h2>
        <SkillGacha />
      </section>

      {/* Projects */}
      <section
        id="projects"
        className="max-w-5xl mx-auto px-6 sm:px-8 pb-14 sm:pb-20"
      >
        <h2 className="text-xl sm:text-2xl font-semibold mb-6">
          Featured Projects
        </h2>

        <div className="grid gap-5 sm:grid-cols-2">
          {/* Yummunity */}
          <article className="rounded-xl border border-border bg-card p-5 hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition">
            <h3 className="font-semibold">Yummunity Blog (Full-stack)</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Next.js + NestJS platform. Prisma tuning, caching, and image
              optimization.
            </p>
            <div className="mt-3 text-sm">
              <a
                className="underline mr-4 text-primary hover:text-accent"
                href="https://github.com/ainun-11/Yummunity-blog"
                target="_blank"
                rel="noreferrer"
              >
                Code
              </a>
              <span className="underline text-primary/70 opacity-70">
                Case study (soon)
              </span>
            </div>
          </article>

          {/* Howl’s Moving Café */}
          <article className="rounded-xl border border-border bg-card p-5 hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition">
            <h3 className="font-semibold">Howl’s Moving Café</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Classic PHP/MySQL app with auth, cart, checkout, and minimal
              admin.
            </p>
            <div className="mt-3 text-sm">
              <a
                className="underline text-primary hover:text-accent"
                href="https://github.com/ainun-11/howls-moving-cafe"
                target="_blank"
                rel="noreferrer"
              >
                Code
              </a>
            </div>
          </article>

          {/* DermaCore */}
          <article className="rounded-xl border border-border bg-card p-5 hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition">
            <h3 className="font-semibold">DermaCore (Skin-care portal)</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Profiles, blog CMS, dermatologist search. PHP + MySQL.
            </p>
            <div className="mt-3 text-sm">
              <a
                className="underline text-primary hover:text-accent"
                href="https://github.com/ainun-11/DermaCore"
                target="_blank"
                rel="noreferrer"
              >
                Code
              </a>
            </div>
          </article>

          {/* Scribbler Realtime */}
          <article className="rounded-xl border border-border bg-card p-5 hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition">
            <h3 className="font-semibold">Scribbler Realtime</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Socket.IO relay with Express; plug a canvas UI for collaborative
              drawing.
            </p>
            <div className="mt-3 text-sm">
              <a
                className="underline text-primary hover:text-accent"
                href="https://github.com/ainun-11/scribbler-realtime"
                target="_blank"
                rel="noreferrer"
              >
                Code
              </a>
            </div>
          </article>

          {/* Flutter projects */}
          <article className="rounded-xl border border-border bg-card p-5 hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition">
            <h3 className="font-semibold">TravelStay Bangladesh (Flutter)</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Travel/stay UI with clean navigation and layout components.
            </p>
            <div className="mt-3 text-sm">
              <a
                className="underline text-primary hover:text-accent"
                href="https://github.com/ainun-11/travelstay-bangladesh"
                target="_blank"
                rel="noreferrer"
              >
                Code
              </a>
            </div>
          </article>

          <article className="rounded-xl border border-border bg-card p-5 hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition">
            <h3 className="font-semibold">Music Player (Flutter)</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Playlist queue, albums & artist views; roadmap for favorites &
              search.
            </p>
            <div className="mt-3 text-sm">
              <a
                className="underline text-primary hover:text-accent"
                href="https://github.com/ainun-11/Music_Player"
                target="_blank"
                rel="noreferrer"
              >
                Code
              </a>
            </div>
          </article>
        </div>
      </section>

      {/* Animated mini-timeline */}
      <MicroTimeline />

      {/* Footer */}
      <footer className="border-t border-border">
        <div className="max-w-5xl mx-auto px-6 sm:px-8 py-10 text-sm text-muted-foreground flex flex-col sm:flex-row gap-2 sm:gap-4 sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Atika H Ainun</p>
          <p>
            <a className="underline hover:text-accent" href="mailto:you@email.com">
              you@email.com
            </a>{" "}
            ·{" "}
            <a
              className="underline hover:text-accent"
              href="https://github.com/ainun-11"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>{" "}
            ·{" "}
            <a
              className="underline hover:text-accent"
              href="https://linkedin.com/in/your-handle"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </p>
        </div>
      </footer>
    </main>
  );
}
