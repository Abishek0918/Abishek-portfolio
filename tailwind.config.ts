import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        body: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        heading: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
        display: ["var(--font-display)", "sans-serif"],
      },
      colors: {
        brand: "var(--brand-cycle)",
        fg: "#dee2e6",
        muted: "rgba(214, 227, 255, 0.68)",
        accent: "#2dacf9",
        dark: "#000000",
        surface: "#1e2226",
      },
    },
  },
  plugins: [],
};
export default config;
