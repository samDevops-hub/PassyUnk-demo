import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          red: "#c41e3a",
          "red-dark": "#9a1830",
          cream: "#f5f0e8",
          "cream-dark": "#e8e0d4",
          ink: "#121212",
          charcoal: "#1e1e1e",
          neon: "#ff3366",
          gold: "#d4a012",
        },
      },
      maxWidth: {
        site: "72rem",
      },
      boxShadow: {
        card: "0 4px 24px rgba(0,0,0,0.25)",
        lift: "0 12px 40px rgba(0,0,0,0.35)",
      },
      fontFamily: {
        display: [
          "Impact",
          "Haettenschweiler",
          "Arial Narrow Bold",
          "sans-serif",
        ],
        sans: [
          "Segoe UI",
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};

export default config;
