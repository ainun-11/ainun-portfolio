import type { Metadata } from "next";
import localFont from "next/font/local";
import { personal } from "@/content/portfolio";
import "./globals.css";
import "./ocean-world.css";
import "./editorial.css";
import "./aquarium.css";
import "./refinement.css";
import "./fluid-water.css";
import "./academic.css";

const sans = localFont({
  src: "../../public/fonts/geist-latin.woff2",
  variable: "--font-sans",
  weight: "100 900",
  display: "swap",
});
const serif = localFont({
  src: [
    { path: "../../public/fonts/cormorant-garamond.woff2", weight: "300 700", style: "normal" },
    { path: "../../public/fonts/cormorant-garamond-italic.woff2", weight: "300 700", style: "italic" },
  ],
  variable: "--font-serif",
  display: "swap",
});
const title = personal.name;
const description = "Atika Hossain Ainun’s research interests in human-computer interaction, privacy, safety, and human agency under constrained autonomy, alongside selected design and development work and a personal corner.";
export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL(
    personal.siteUrl ||
      process.env.NEXT_PUBLIC_SITE_URL ||
      "http://localhost:3000",
  ),
  ...(personal.siteUrl ? { alternates: { canonical: "/" } } : {}),
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_US",
    siteName: "Ainun — Beneath the Surface",
  },
  twitter: { card: "summary_large_image", title, description },
  icons: { icon: "/images/ainun-bubble.png", apple: "/images/ainun-bubble.png" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${sans.variable} ${serif.variable}`}>{children}</body>
    </html>
  );
}
