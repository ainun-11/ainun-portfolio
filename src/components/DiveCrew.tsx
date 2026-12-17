"use client";
import Image from "next/image";
import { useRef, useState, type CSSProperties } from "react";
import { cats } from "@/content/portfolio";
import { PixelArt } from "./PixelArt";
import { useSceneActive } from "./useSceneActive";
export function DiveCrew() {
  const [selected, setSelected] = useState<string | null>(null),
    root = useRef<HTMLDivElement>(null);
  const active = useSceneActive(root);
  return (
    <div ref={root} className="dive-crew" data-active={active}>
      <h3>Meet my little dive crew.</h3>
      <div className="crew-swimmers">
        {cats.map((cat, i) => (
          <figure
            key={cat.name}
            className="crew-cat"
            style={
              {
                "--cat-delay": `${-i * 2.4}s`,
                "--cat-height": `${i === 1 ? -18 : i === 2 ? 12 : 0}px`,
              } as CSSProperties
            }
          >
            {cat.description ? (
              <button
                aria-label={`About ${cat.name}`}
                aria-expanded={selected === cat.name}
                onClick={() =>
                  setSelected(selected === cat.name ? null : cat.name)
                }
                onFocus={() => setSelected(cat.name)}
              >
                <Image
                  src={cat.image}
                  alt={`${cat.name} wearing a pixel-art bubble helmet`}
                  width={724}
                  height={724}
                  sizes="(max-width:600px) 28vw, 250px"
                />
              </button>
            ) : (
              <Image
                src={cat.image}
                alt={`${cat.name} wearing a pixel-art bubble helmet`}
                width={724}
                height={724}
                sizes="(max-width:600px) 28vw, 250px"
              />
            )}
            <span className="cat-bubbles" aria-hidden="true">
              <PixelArt kind="bubble" />
              <PixelArt kind="bubble" />
            </span>
            <figcaption>{cat.name}</figcaption>
            {cat.description && (
              <p className="cat-note" data-open={selected === cat.name}>
                {cat.description}
              </p>
            )}
          </figure>
        ))}
      </div>
    </div>
  );
}
