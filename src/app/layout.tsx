import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Self-hosted fonts (SIL OFL) so builds never depend on Google Fonts.
const inter = localFont({ src: "./fonts/inter-var.woff2", weight: "100 900", variable: "--font-inter", display: "swap" });
const mono = localFont({ src: "./fonts/jetbrains-mono.woff2", weight: "100 800", variable: "--font-mono", display: "swap" });
const display = localFont({ src: "./fonts/unbounded-900.woff2", weight: "900", variable: "--font-display", display: "swap" });

export const metadata: Metadata = {
  title: "Abishek S — The full-stack AI engineer",
  description:
    "Portfolio of Abishek S: AI & full-stack engineer. LLM tooling, computer vision, production backends and VR — final-year B.Tech AI & Data Science, KGISL Institute of Technology.",
  openGraph: {
    title: "Abishek S — The full-stack AI engineer",
    description: "LLM tooling, computer vision, production backends and VR.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable} ${display.variable}`}>
      <body className="font-body">{children}</body>
    </html>
  );
}
