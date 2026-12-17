import { ImageResponse } from "next/og";
import { personal } from "@/content/portfolio";
export const alt = `${personal.name} — ${personal.identity}. A personal universe beneath the surface.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "80px",
        color: "#343F52",
        background: "linear-gradient(135deg, #E0DECD, #B5D1D3 55%, #D8B3BC)",
        position: "relative",
      }}
    >
      <div
        style={{
          display: "flex",
          fontSize: 20,
          letterSpacing: 5,
          marginBottom: 40,
        }}
      >
        BENEATH THE SURFACE
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 84,
          fontFamily: "serif",
          maxWidth: 900,
        }}
      >
        {personal.name}
      </div>
      <div style={{ display: "flex", fontSize: 28, marginTop: 32 }}>
        {personal.identity}
      </div>
      <div
        style={{
          display: "flex",
          position: "absolute",
          right: 65,
          bottom: 60,
          width: 130,
          height: 130,
          border: "2px solid #ffffff",
          borderRadius: "50%",
          background: "linear-gradient(135deg, #ffffff55, #D8B3BC55)",
        }}
      />
    </div>,
    size,
  );
}
