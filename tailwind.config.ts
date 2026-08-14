import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#111111",
        paper: "#F9F9FB",
        gold: "#D4AF37",
        charcoal: "#27272A",
        obsidian: "#0D0D0E",
        night: "#161618",
        moon: "#ECECEE",
        "dark-gold": "#F1C40F"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "sans-serif"],
        serif: ["var(--font-playfair)", "Playfair Display", "serif"]
      },
      boxShadow: {
        drawer: "-24px 0 48px rgba(17, 17, 17, 0.18)"
      }
    }
  },
  plugins: []
};

export default config;
