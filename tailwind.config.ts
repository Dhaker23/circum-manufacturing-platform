import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

/**
 * CIRCUM Tailwind config (v4, CSS-first).
 * Per ADR-0008 H4: color tokens are defined in `src/app/globals.css` via @theme inline
 * (OKLCH values). This JS config only declares content paths, dark mode, and plugins.
 * Do NOT re-declare colors here with hsl(var(--x)) — that caused the OKLCH/HSL mismatch.
 */
const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [tailwindcssAnimate],
};
export default config;
