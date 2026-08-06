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
        navy: {
          50: "#eef0f8",
          100: "#d5d9eb",
          200: "#aab2d6",
          500: "#3d4577",
          700: "#252854",
          800: "#1a1d42",
          900: "#10122e",
          950: "#0a0b1f",
        },
        gold: {
          400: "#d4a843",
          500: "#c5a028",
          600: "#a8861f",
        },
        brand: {
          50: "#eef0f8",
          100: "#d5d9eb",
          500: "#3d4577",
          600: "#252854",
          700: "#1a1d42",
          900: "#10122e",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
