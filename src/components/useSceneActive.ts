"use client";
import { useEffect, useState, type RefObject } from "react";
/** Intersection and tab visibility suspend work without advancing the simulation clock. */
export function useSceneActive(ref: RefObject<HTMLElement | null>) {
  const [visible, setVisible] = useState(false);
  const [awake, setAwake] = useState(true);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: "80px" },
    );
    if (ref.current) observer.observe(ref.current);
    const update = () => setAwake(!document.hidden);
    update();
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, [ref]);
  return visible && awake;
}
