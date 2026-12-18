"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { personal } from "@/content/portfolio";
import {
  clamp,
  createSwimmer,
  fishPose,
  mouth,
  swim,
  type Swimmer,
} from "@/lib/swimming";
import { useOceanMotion } from "./SiteControls";
import { useSceneActive } from "./useSceneActive";
import { PixelArt } from "./PixelArt";
import { PixelGarden } from "./Ocean";
type Bubble = {
  id: number;
  x: number;
  y: number;
  radius: number;
  speed: number;
  points: number;
  pearl: boolean;
};
type Burst = { id: number; x: number; y: number; life: number };
type Session = {
  fish: Swimmer;
  bubbles: Bubble[];
  bursts: Burst[];
  target: number | null;
  score: number;
  eaten: number;
  combo: number;
  nextId: number;
  clock: number;
  spawnClock: number;
};
const fresh = (): Session => ({
  fish: createSwimmer(180, 200),
  bubbles: [],
  bursts: [],
  target: null,
  score: 0,
  eaten: 0,
  combo: 0,
  nextId: 1,
  clock: 0,
  spawnClock: 0,
});
const sizeFor = (width: number, eaten: number) => Math.min(width < 500 ? 128 : 180, (width < 500 ? 94 : 132) + eaten * 1.3);
export function BubbleMunch() {
  const area = useRef<HTMLDivElement>(null),
    model = useRef<Session>(fresh());
  const dimensions = useRef({ width: 700, height: 450 });
  const motion = useOceanMotion(),
    active = useSceneActive(area);
  const [phase, setPhase] = useState<"idle" | "running" | "paused" | "ended">(
    "idle",
  );
  const [view, setView] = useState<Session>(fresh),
    [best, setBest] = useState(0);
  const bestRef = useRef(0),
    [announcement, setAnnouncement] = useState("");
  function publish() {
    const s = model.current;
    setView({
      ...s,
      fish: { ...s.fish },
      bubbles: s.bubbles.map((b) => ({ ...b })),
      bursts: s.bursts.map((b) => ({ ...b })),
    });
  }
  const fishSize = (eaten: number) => sizeFor(dimensions.current.width, eaten);
  function spawn(initial = false) {
    const s = model.current,
      { width, height } = dimensions.current;
    if (s.bubbles.length >= 12) return;
    const pearl = Math.random() < 0.13,
      radius = pearl ? 23 : [17, 22, 28][Math.floor(Math.random() * 3)];
    const level = 1 + Math.floor(s.eaten / 8),
      margin = Math.min(98, width * 0.28);
    let x = 0,
      y = 0,
      clear = false;
    for (let attempt = 0; attempt < 18; attempt++) {
      x = margin + Math.random() * (width - margin * 2);
      y = initial ? 90 + Math.random() * (height - 190) : height - 62;
      if (
        s.bubbles.every(
          (b) =>
            Math.hypot(b.x - x, b.y - y) > Math.max(48, b.radius + radius + 8),
        )
      ) {
        clear = true;
        break;
      }
    }
    if (!clear) return;
    s.bubbles.push({
      id: s.nextId++,
      x,
      y,
      radius,
      pearl,
      points: pearl ? 50 : radius === 17 ? 30 : radius === 22 ? 20 : 10,
      speed: Math.min(32, 8 + level * 1.8 + (28 - radius) * 0.6),
    });
  }
  function catchBubble(b: Bubble) {
    const s = model.current;
    if (!s.bubbles.some((item) => item.id === b.id)) return;
    s.eaten++;
    s.combo++;
    s.score += b.points * Math.min(5, 1 + Math.floor((s.combo - 1) / 3));
    s.target = null;
    s.bubbles = s.bubbles.filter((item) => item.id !== b.id);
    s.bursts = [
      ...s.bursts.slice(-3),
      { id: b.id, x: b.x, y: b.y, life: 0.65 },
    ];
    if (s.score > bestRef.current) {
      bestRef.current = s.score;
      setBest(s.score);
      try {
        localStorage.setItem("bubble-munch-best", String(s.score));
      } catch {}
    }
    setAnnouncement(
      `${b.points * Math.min(5, 1 + Math.floor((s.combo - 1) / 3))} points. Score ${s.score}.`,
    );
    if (!motion) {
      s.bursts = [];
      spawn(true);
    }
    if (document.activeElement?.getAttribute("data-bubble-id") === String(b.id))
      requestAnimationFrame(() =>
        area.current
          ?.querySelector<HTMLButtonElement>(".endless-bubble")
          ?.focus({ preventScroll: true }),
      );
  }
  function select(id: number) {
    if (phase !== "running") return;
    const s = model.current,
      b = s.bubbles.find((item) => item.id === id);
    if (!b) return;
    s.target = id;
    s.fish.goalX = null;
    if (!motion) {
      s.fish.x = clamp(
        b.x + fishSize(s.eaten) * 0.35,
        fishSize(s.eaten) / 2,
        dimensions.current.width - fishSize(s.eaten) / 2,
      );
      s.fish.y = b.y;
      s.fish.heading = Math.PI;
      s.fish.direction = -1;
      s.fish.tilt = 0;
      s.fish.vx = s.fish.vy = 0;
      catchBubble(b);
    }
    publish();
  }
  function start() {
    const { width, height } = dimensions.current;
    model.current = fresh();
    model.current.fish = createSwimmer(width / 2, height / 2);
    for (let i = 0; i < 6; i++) spawn(true);
    setPhase("running");
    setAnnouncement(
      "Session started. Select a bubble with click, tap, or Tab and Enter.",
    );
    publish();
    requestAnimationFrame(() =>
      area.current
        ?.querySelector<HTMLButtonElement>(".endless-bubble")
        ?.focus({ preventScroll: true }),
    );
  }
  useEffect(() => {
    try {
      const value = Number(localStorage.getItem("bubble-munch-best"));
      if (Number.isFinite(value) && value > 0) {
        bestRef.current = value;
        setBest(value);
      }
    } catch {}
    const observer = new ResizeObserver(([entry]) => {
      dimensions.current = {
        width: entry.contentRect.width,
        height: entry.contentRect.height,
      };
      const { width, height } = dimensions.current;
      const s = model.current;
      const margin = sizeFor(width, s.eaten) / 2 + 2;
      s.fish.x = clamp(s.fish.x, margin, width - margin);
      s.fish.y = clamp(s.fish.y, margin, height - margin);
      s.bubbles.forEach((b) => {
        b.x = clamp(b.x, 70, width - 70);
        b.y = clamp(b.y, 50, height - 50);
      });
      setView({ ...s, fish: { ...s.fish }, bubbles: s.bubbles.map(b => ({ ...b })) });
    });
    if (area.current) observer.observe(area.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (phase !== "running" || !active) return;
    if (!motion) {
      const s = model.current,
        target = s.bubbles.find((b) => b.id === s.target);
      if (target) {
        s.fish.x = clamp(
          target.x + fishSize(s.eaten) * 0.35,
          fishSize(s.eaten) / 2,
          dimensions.current.width - fishSize(s.eaten) / 2,
        );
        s.fish.y = target.y;
        s.fish.heading = Math.PI;
        s.fish.direction = -1;
        s.fish.tilt = 0;
        s.fish.vx = s.fish.vy = 0;
        catchBubble(target);
        publish();
      }
      const interval = setInterval(() => {
        spawn(true);
        publish();
      }, 2500);
      return () => clearInterval(interval);
    }
    let frame = 0,
      previous = 0,
      paint = 0;
    const tick = (now: number) => {
      const dt = previous ? Math.min(0.04, (now - previous) / 1000) : 0;
      previous = now;
      const s = model.current,
        { width, height } = dimensions.current;
      s.clock += dt;
      s.spawnClock += dt;
      if (s.spawnClock > Math.max(0.8, 2.3 - Math.floor(s.eaten / 8) * 0.15)) {
        spawn();
        s.spawnClock = 0;
      }
      for (const b of s.bubbles) b.y -= b.speed * dt;
      if (s.bubbles.some((b) => b.id === s.target && b.y < -b.radius)) {
        s.target = null;
        s.combo = 0;
        setAnnouncement("That bubble drifted away. Choose another.");
      }
      const focused = s.bubbles.find(
        (b) =>
          b.y < -b.radius &&
          document.activeElement?.getAttribute("data-bubble-id") ===
            String(b.id),
      );
      s.bubbles = s.bubbles.filter((b) => b.y >= -b.radius);
      if (focused)
        requestAnimationFrame(() =>
          area.current
            ?.querySelector<HTMLButtonElement>(".endless-bubble")
            ?.focus({ preventScroll: true }),
        );
      const target = s.bubbles.find((b) => b.id === s.target);
      const goal = target || {
        x: width * (0.5 + 0.28 * Math.cos(s.clock * 0.2)),
        y: height * (0.5 + 0.2 * Math.sin(s.clock * 0.3)),
      };
      const size = fishSize(s.eaten);
      swim(
        s.fish,
        goal,
        dt,
        width,
        height,
        size,
        target ? 145 + Math.min(40, s.eaten) : 48,
      );
      const point = mouth(s.fish, size);
      if (
        target &&
        Math.hypot(point.x - target.x, point.y - target.y) < target.radius + 7
      )
        catchBubble(target);
      s.bursts.forEach((b) => (b.life -= dt));
      s.bursts = s.bursts.filter((b) => b.life > 0);
      if (now - paint > 32) {
        publish();
        paint = now;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
    // The running loop reads its mutable session; snapshots never restart the controller.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, active, motion]);
  const pose = fishPose(view.fish),
    size = fishSize(view.eaten),
    playing = phase === "running";
  return (
    <section
      id="aquarium"
      className="munch-section section-wrap"
      aria-labelledby="munch-title"
    >
      <div className="munch-heading">
        <h2 id="munch-title">
          Bubble <em>Munch.</em>
        </h2>
      </div>
      <dl className="aquarium-scores">
        <div>
          <dt>Score</dt>
          <dd data-score>{view.score}</dd>
        </div>
        <div>
          <dt>Personal best</dt>
          <dd data-best>{best}</dd>
        </div>
        <div>
          <dt>Bubbles eaten</dt>
          <dd data-eaten>{view.eaten}</dd>
        </div>
        <div>
          <dt>Combo</dt>
          <dd>
            {Math.min(5, 1 + Math.floor(Math.max(0, view.combo - 1) / 3))}×
          </dd>
        </div>
        <div>
          <dt>Level</dt>
          <dd>{1 + Math.floor(view.eaten / 8)}</dd>
        </div>
      </dl>
      <div
        ref={area}
        className="munch-arena endless-arena"
        role="group"
        aria-label="Bubble Munch game"
        aria-describedby="game-instructions"
        data-phase={phase}
        data-target={view.target ?? ""}
        data-active={playing && active}
      >
        <div className="aquarium-light" aria-hidden="true" />
        <div className="aquarium-bed" aria-hidden="true" />
        <PixelGarden className="game-garden garden-left" />
        <PixelGarden className="game-garden garden-right" />
        {phase === "idle" ? (
          <div className="game-start">
            <Image
              src={personal.assets.fishMascot}
              alt="Ainun’s original pastel fish"
              width={1280}
              height={1280}
              sizes="180px"
              style={{ width: size, height: size }}
            />
            <button className="button button-dark" onClick={start}>
              Start swimming
            </button>
          </div>
        ) : (
          <>
            <div
              className="aquarium-fish"
              aria-hidden="true"
              data-heading={view.fish.heading}
              data-direction={view.fish.direction}
              data-speed={view.fish.speed}
              data-tilt={pose.angle}
              style={{
                left: view.fish.x,
                top: view.fish.y,
                width: size,
                height: size,
              }}
            >
              <div className="game-fish-body" style={{ transform: `translateY(${motion ? pose.bob : 0}px) rotate(${pose.angle}deg)` }}>
                <Image
                  src={personal.assets.fishMascot}
                  alt=""
                  width={1280}
                  height={1280}
                  sizes="180px"
                  className="game-facing game-facing-left"
                  style={{
                    opacity: view.fish.direction === -1 ? 1 : 0,
                  }}
                />
                <Image src={personal.assets.fishMascot} alt="" width={1280} height={1280} sizes="180px" className="game-facing game-facing-right" style={{ opacity: view.fish.direction === 1 ? 1 : 0 }} />
              </div>
              <span className="fish-trail">
                <PixelArt kind="bubble" />
                <PixelArt kind="bubble" />
              </span>
            </div>
            {view.bubbles.map((b) => (
              <button
                key={b.id}
                data-bubble-id={b.id}
                className={`endless-bubble ${b.pearl ? "pearl-bubble" : ""}`}
                style={{
                  left: b.x,
                  top: b.y,
                  width: Math.max(48, b.radius * 2),
                  height: Math.max(48, b.radius * 2),
                }}
                disabled={!playing}
                aria-pressed={view.target === b.id}
                aria-label={`${b.pearl ? "Pearl" : "Bubble"} ${b.id}, ${b.points} points`}
                onClick={() => select(b.id)}
              >
                <PixelArt kind="bubble" />
                <span className="bubble-value">{b.points}</span>
              </button>
            ))}
            {motion &&
              view.bursts.map((b) => (
                <div
                  key={b.id}
                  className="aquarium-burst"
                  aria-hidden="true"
                  style={{ left: b.x, top: b.y }}
                >
                  {Array.from({ length: 8 }, (_, i) => (
                    <i
                      key={i}
                      style={{
                        transform: `translate(${Math.cos((i * Math.PI) / 4) * (1 - b.life / 0.65) * 55}px,${Math.sin((i * Math.PI) / 4) * (1 - b.life / 0.65) * 55}px)`,
                        opacity: b.life / 0.65,
                      }}
                    />
                  ))}
                </div>
              ))}
            {(phase === "paused" || phase === "ended") && (
              <div className="aquarium-overlay">
                <p>
                  {phase === "paused"
                    ? "A moment of still water."
                    : `Session complete. ${view.score} points.`}
                </p>
                <button
                  className="button button-dark"
                  onClick={() =>
                    phase === "paused" ? setPhase("running") : start()
                  }
                >
                  {phase === "paused" ? "Resume" : "Start new session"}
                </button>
              </div>
            )}
          </>
        )}
      </div>
      <div className="aquarium-controls">
        {playing && (
          <button className="button" onClick={() => setPhase("paused")}>
            Pause
          </button>
        )}
        {(playing || phase === "paused") && (
          <>
            <button className="button" onClick={start}>
              Restart
            </button>
            <button
              className="button"
              onClick={() => {
                model.current.target = null;
                model.current.bursts = [];
                publish();
                setPhase("ended");
                setAnnouncement(
                  `Session ended. ${model.current.score} points.`,
                );
              }}
            >
              End session
            </button>
          </>
        )}
      </div>
      <p id="game-instructions">
        Select a bubble with click, tap, or Tab + Enter. Smaller bubbles earn
        more; pearl bubbles earn 50. Every three catches increases your
        multiplier, up to 5×. A missed target resets your combo.
      </p>
      {!motion && (
        <p className="still-water-note">
          Still-water mode: bubbles stay still and catches are immediate.
        </p>
      )}
      <p className="sr-only" role="status" aria-live="polite">
        {announcement}
      </p>
    </section>
  );
}
