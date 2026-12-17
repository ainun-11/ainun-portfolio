import type { CSSProperties } from "react";
import { PixelArt } from "./PixelArt";

export function Bubble({
  className = "",
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <span
      aria-hidden="true"
      className={`ocean-bubble pixel-ocean-bubble ${className}`}
      style={style}
    >
      <PixelArt kind="bubble" />
    </span>
  );
}
export function PixelGarden({ className = "" }: { className?: string }) {
  return <PixelArt kind="reef" className={`pixel-garden ${className}`} />;
}
export function Shell({ className = "" }: { className?: string }) {
  return <PixelArt kind="shell" className={className} />;
}
