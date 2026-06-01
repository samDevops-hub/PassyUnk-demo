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
          ink: "#1a1a1a",
          neon: "#ff2d55",
        },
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
