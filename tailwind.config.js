/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#09090B",
        surface: "#111114",
        "surface-elevated": "#18181B",
        ink: "#FAFAFA",
        "ink-muted": "#A1A1AA",
        "ink-subtle": "#71717A",
        accent: "#FACC15",
        "accent-deep": "#EAB308",
        "swarm-blue": "#38BDF8",
        "swarm-rose": "#FB7185",
        "swarm-violet": "#A78BFA",
        "swarm-emerald": "#34D399",
      },
      fontFamily: {
        display: ["var(--font-display)", "Archivo", "sans-serif"],
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "monospace"],
      },
    },
  },
  plugins: [],
};
