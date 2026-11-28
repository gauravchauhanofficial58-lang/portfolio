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
        "brand-bg": "#050505",
        "brand-bg-secondary": "#0A0A0A",
        "brand-surface": "#121212",
        "brand-cream": "#F4EDE1",
        "brand-white": "#EDEAE3",
        "brand-yellow": "#FFD600",
        "brand-gold": "#EABF35",
        "brand-purple": "#A78BFA",
        "brand-pink": "#E9A2C6",
        "brand-grey": "#898989",
      },
      fontFamily: {
        display: ["var(--font-display)", "Barlow Condensed", "sans-serif"],
        serif: ["var(--font-serif)", "Cormorant Garamond", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "monospace"],
      },
      boxShadow: {
        "yellow-soft": "0 12px 40px -8px rgba(255, 214, 0, 0.25)",
        "card-depth": "0 24px 60px -15px rgba(0, 0, 0, 0.85)",
      },
    },
  },
  plugins: [],
};
