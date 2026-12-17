"use client";
import Image from "next/image";
import { useRef, type CSSProperties } from "react";
import { personal } from "@/content/portfolio";
import { useOceanMotion } from "./SiteControls";
import { useSceneActive } from "./useSceneActive";
import { PixelArt } from "./PixelArt";

// One fish per separated lane; different depths, phases and speeds prevent formations.
const routes = [
  { size: 108, duration: 47, delay: -9, drift: 10, direction: "left" },
  { size: 76, duration: 63, delay: -39, drift: 7, direction: "right" },
  { size: 94, duration: 53, delay: -17, drift: 12, direction: "left" },
  { size: 68, duration: 71, delay: -54, drift: 8, direction: "right" },
  { size: 112, duration: 49, delay: -32, drift: 11, direction: "right" },
  { size: 83, duration: 59, delay: -5, drift: 9, direction: "left" },
];
export function SwimmingFish({ className = "", seed = 0 }: { className?: string; seed?: number }) {
  const area = useRef<HTMLDivElement>(null);
  const active = useSceneActive(area);
  const motion = useOceanMotion();
  const route = routes[seed % routes.length];
  return (
    <div ref={area} className={`swim-territory ${className}`} aria-hidden="true" data-active={active && motion} data-direction={route.direction}
      style={{ "--swim-size": `${route.size}px`, "--swim-duration": `${route.duration}s`, "--swim-delay": `${route.delay}s`, "--swim-drift": `${route.drift}px`, "--bob-duration": `${6.5 + seed * 0.7}s`, "--rest-x": `${14 + (seed * 29) % 72}%` } as CSSProperties}>
      <div className="free-swimmer">
        <div className="fish-body">
          <Image src={personal.assets.fishMascot} alt="" width={1280} height={1280} sizes="112px" />
          <span className="fish-trail"><PixelArt kind="bubble" /><PixelArt kind="bubble" /></span>
        </div>
      </div>
    </div>
  );
}

