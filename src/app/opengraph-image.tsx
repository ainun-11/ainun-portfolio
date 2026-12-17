import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { personal } from "@/content/portfolio";

export const alt = `${personal.name}. ${personal.motto} Original pixel-art bubble and fish.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const art = await readFile(join(process.cwd(), "public/images/ainun-bubble.png"));
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", padding: "70px", color: "#343F52", background: "linear-gradient(135deg, #E0DECD, #B5D1D3 55%, #D8B3BC)" }}>
      <div style={{ display: "flex", flexDirection: "column", width: 700 }}>
        <div style={{ display: "flex", fontSize: 18, letterSpacing: 4, marginBottom: 36 }}>BENEATH THE SURFACE</div>
        <div style={{ display: "flex", fontSize: 84, lineHeight: 1.05, fontFamily: "serif" }}>{personal.name}</div>
        <div style={{ display: "flex", fontSize: 24, marginTop: 36, fontFamily: "serif", fontStyle: "italic" }}>{personal.motto}</div>
      </div>
      {/* Satori renders the original artwork directly, without next/image. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`data:image/png;base64,${art.toString("base64")}`} width={350} height={350} alt="" />
    </div>,
    size,
  );
}
