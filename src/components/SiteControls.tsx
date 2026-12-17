"use client";

import { createContext, useContext, useEffect, useState, useRef } from "react";
import { PixelArt } from "./PixelArt";
import { Menu, X, Pause, Play } from "lucide-react";

const MotionContext = createContext(true);
export const useOceanMotion = () => useContext(MotionContext);
const navigation = [
  ["home", "Home"],
  ["research", "Research"],
  ["projects", "Projects"],
  ["about", "Journey"],
  ["personal", "Personal Corner"],
  ["contact", "Contact"],
];

export function SiteControls({ children }: { children: React.ReactNode }) {
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(true);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const navRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [marker, setMarker] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const update = () => {
      const nav = navRef.current;
      const link = nav?.querySelector<HTMLAnchorElement>(
        `a[href="#${preview || active}"]`,
      );
      if (nav && link)
        setMarker({
          x: link.offsetLeft + link.offsetWidth / 2 - 7,
          y: link.offsetTop + link.offsetHeight - 3,
        });
    };
    update();
    const observer = new ResizeObserver(update);
    if (navRef.current) observer.observe(navRef.current);
    document.fonts.ready.then(update);
    return () => observer.disconnect();
  }, [active, preview, open]);
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(preference.matches);
    update();
    try {
      setPaused(localStorage.getItem("ocean-motion") === "paused");
    } catch {
      /* Storage is optional. */
    }
    preference.addEventListener("change", update);
    let scrollFrame = 0;
    const updateActive = () => {
      scrollFrame = 0;
      const readingLine = Math.max(110, window.innerHeight * 0.25);
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const section = [...navigation].reverse().find(([id]) => {
        const element = document.getElementById(id);
        return element && element.getBoundingClientRect().top <= readingLine;
      });
      setActive(atBottom ? "contact" : section?.[0] || "home");
    };
    const scheduleActive = () => {
      if (!scrollFrame) scrollFrame = requestAnimationFrame(updateActive);
    };
    updateActive();
    window.addEventListener("scroll", scheduleActive, { passive: true });
    window.addEventListener("resize", scheduleActive);
    return () => {
      preference.removeEventListener("change", update);
      window.removeEventListener("scroll", scheduleActive);
      window.removeEventListener("resize", scheduleActive);
      cancelAnimationFrame(scrollFrame);
    };
  }, []);
  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        document.getElementById("menu-toggle")?.focus();
      }
    };
    if (open) document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open]);
  const motion = !paused && !reduced;
  useEffect(() => {
    const header = headerRef.current;
    if (!header || !motion) return;
    let frame = 0;
    let x = 50, y = 50, targetX = 50, targetY = 50;
    const settle = () => {
      x += (targetX - x) * 0.1;
      y += (targetY - y) * 0.1;
      header.style.setProperty("--water-x", `${x}%`);
      header.style.setProperty("--water-y", `${y}%`);
      frame = Math.abs(targetX - x) + Math.abs(targetY - y) > 0.1 ? requestAnimationFrame(settle) : 0;
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const box = header.getBoundingClientRect();
      targetX = (event.clientX - box.left) / box.width * 100;
      targetY = (event.clientY - box.top) / box.height * 100;
      if (!frame) frame = requestAnimationFrame(settle);
    };
    const leave = () => {
      targetX = targetY = 50;
      if (!frame) frame = requestAnimationFrame(settle);
    };
    header.addEventListener("pointermove", move);
    header.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      header.removeEventListener("pointermove", move);
      header.removeEventListener("pointerleave", leave);
      header.style.removeProperty("--water-x");
      header.style.removeProperty("--water-y");
    };
  }, [motion]);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => (entry.target as HTMLElement).dataset.inView = String(entry.isIntersecting));
    }, { rootMargin: "80px" });
    const observeScenes = () => document.querySelectorAll(".project-cover, .hero-art").forEach(node => observer.observe(node));
    observeScenes();
    const mutations = new MutationObserver(observeScenes);
    const projects = document.querySelector(".projects-grid");
    if (projects) mutations.observe(projects, { childList: true });
    const site = headerRef.current?.parentElement;
    const visibility = () => { if (site) site.dataset.sleeping = String(document.hidden); };
    visibility();
    document.addEventListener("visibilitychange", visibility);
    return () => { observer.disconnect(); mutations.disconnect(); document.removeEventListener("visibilitychange", visibility); };
  }, []);
  return (
    <MotionContext.Provider value={motion}>
      <div className="ocean-site" data-motion={motion ? "on" : "off"}>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <header className="site-header" ref={headerRef}>
          <span className="nav-water" aria-hidden="true">
            <span className="nav-current nav-current-one" />
            <span className="nav-current nav-current-two" />
            <span className="nav-water-glint" />
          </span>
          <a className="wordmark" href="#home" aria-label="Ainun — home">
            <span className="brand-bubble" aria-hidden="true">
              <PixelArt kind="bubble" />
            </span>{" "}
            Ainun 11
          </a>
          <nav
            ref={navRef}
            onMouseLeave={() => setPreview(null)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget))
                setPreview(null);
            }}
            id="main-navigation"
            className={open ? "navigation is-open" : "navigation"}
            aria-label="Main navigation"
          >
            <span
              className="nav-bubble"
              aria-hidden="true"
              style={{ transform: `translate(${marker.x}px, ${marker.y}px)` }}
            >
              <PixelArt kind="bubble" />
            </span>
            {navigation.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={active === id ? "location" : undefined}
                onMouseEnter={() => setPreview(id)}
                onFocus={() => setPreview(id)}
                onClick={() => {
                  setActive(id);
                  setPreview(null);
                  setOpen(false);
                }}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="header-controls">
            <button
              className="motion-toggle"
              aria-label={
                paused
                  ? "Enable decorative animations"
                  : "Disable decorative animations"
              }
              aria-pressed={paused}
              onClick={() => {
                const value = !paused;
                setPaused(value);
                try {
                  localStorage.setItem("ocean-motion", value ? "paused" : "on");
                } catch {
                  /* Storage is optional. */
                }
              }}
            >
              {paused || reduced ? <Play size={14} /> : <Pause size={14} />}
              <span>{paused || reduced ? "Still waters" : "Motion on"}</span>
            </button>
            <button
              id="menu-toggle"
              className="menu-toggle"
              aria-label={open ? "Close navigation" : "Open navigation"}
              aria-controls="main-navigation"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </header>
        {children}
      </div>
    </MotionContext.Provider>
  );
}
