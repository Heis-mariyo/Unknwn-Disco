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
        sans: ["var(--font-dm-sans)", "sans-serif"],
        inter: ["var(--font-dm-sans)", "sans-serif"],
        poster: ["var(--font-anton)", "sans-serif"],
        editorial: ["var(--font-bricolage)", "sans-serif"],
        mono: ["var(--font-plex-mono)", "monospace"],
      },
      colors: {
        "un-bg": "#05020D",
        "un-bg-card": "#0c0818",
        "un-border": "#2a233b",
        "un-border-ghost": "#504f5e",
        "un-text-gray": "#a0a0a0",
        "un-text-gray-light": "#c0c0c0",
        "un-purple": "#a04aff",
        "un-purple-light": "#c28fff",
        "un-purple-bg": "rgba(160, 74, 255, 0.1)",
        "un-purple-border": "rgba(160, 74, 255, 0.5)",
        "un-blue": "#4b91e0",
        "un-teal": "#4ff1d3",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee 36s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
