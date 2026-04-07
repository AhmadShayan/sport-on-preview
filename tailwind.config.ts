import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        accent: {
          300: "#93c5fd",
          400: "#60a5fa",
          500: "#3b82f6",
          600: "#2563eb",
          700: "#1d4ed8",
        },
        dark: "#0a0a0a",
        charcoal: "#141414",
        smoke: "#1e1e1e",
        chalk: "#f5f5f5",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      animation: {
        "fire-glow": "fireGlow 3s ease-in-out infinite",
      },
      keyframes: {
        fireGlow: {
          "0%, 100%": { boxShadow: "0 0 40px #3b82f64d" },
          "50%": { boxShadow: "0 0 80px #3b82f699" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
