import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: "#0B131E",      // Deep Obsidian background
          card: "#142132",      // Rich Charcoal Card container
          accent: "#D4AF37",    // Warm Brushed Gold accent
          blue: "#1E6B9B",      // AnalytIQ Brand Slate Blue[cite: 1]
          orange: "#E87A24",    // AnalytIQ Brand Amber[cite: 1]
          muted: "#94A3B8",     // Slate Muted Text
          light: "#F8FAFC",     // Off-white primary text
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "sans-serif"],
        serif: ["var(--font-serif)", "serif"],
      },
      boxShadow: {
        glow: "0 0 25px -5px rgba(212, 175, 55, 0.15)",
        card: "0 10px 30px -10px rgba(0, 0, 0, 0.5)",
      },
    },
  },
  plugins: [],
};

export default config;