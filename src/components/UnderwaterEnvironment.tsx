"use client";
import { useEffect, useRef, type CSSProperties } from "react";
import { PixelArt } from "./PixelArt";
import { SwimmingFish } from "./SwimmingFish";

export function UnderwaterEnvironment() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        (entry.target as HTMLElement).dataset.visible = String(entry.isIntersecting);
      }), { rootMargin: "100px" },
    );
    root.current?.querySelectorAll(".ocean-habitat").forEach((scene) => observer.observe(scene));
    const visibility = () => {
      if (root.current) root.current.dataset.sleeping = String(document.hidden);
    };
    document.addEventListener("visibilitychange", visibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);
  return (
    <div className="underwater-environment" ref={root} aria-hidden="true">
      <div className="water-light water-light-surface" />
      <div className="water-light water-light-depth" />
      {[10, 25, 40, 55, 72, 88].map((top, i) => (
        <div key={top} className={`ocean-habitat habitat-${i}`} data-visible="false" style={{ top: `${top}%` }}>
          <div className="water-caustics" style={{ "--current-delay": `${-i * 3.7}s` } as CSSProperties}>
            <span /><span /><span />
          </div>
          <div className="habitat-depth">
            <PixelArt kind="reef" className="habitat-reef reef-near" />
            <PixelArt kind="reef" className="habitat-reef reef-far" />
            <PixelArt kind="shell" className="habitat-shell" />
          </div>
          <SwimmingFish className="habitat-swimmer" seed={i} />
          {[0, 1, 2].map((n) => (
            <span key={n} className={`rising-bubble rising-bubble-${n}`} style={{ "--bubble-delay": `${-(i * 3 + n * 5)}s` } as CSSProperties}>
              <PixelArt kind="bubble" />
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

