import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./content/**/*.ts"],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        card: "var(--card)",
        ink: "var(--ink)",
        muted: "var(--muted)",
        blue: "var(--blue)",
        magenta: "var(--magenta)",
        yellow: "var(--yellow)",
        "blue-tint": "var(--blue-tint)",
        "magenta-tint": "var(--magenta-tint)",
        "yellow-tint": "var(--yellow-tint)",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      // slightly softened neo-brutalism: thinner borders, shorter shadows
      borderWidth: { 2: "1px" },
      borderColor: { ink: "var(--line)" },
      boxShadow: {
        hard: "2px 2px 0 0 var(--shadow)",
        "hard-lg": "4px 4px 0 0 var(--shadow)",
        "hard-blue": "5px 5px 0 0 var(--blue)",
        "hard-magenta": "5px 5px 0 0 var(--magenta)",
      },
    },
  },
  plugins: [],
};
export default config;
