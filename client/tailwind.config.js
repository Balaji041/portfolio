/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["DM Sans", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      colors: {
        surface: {
          DEFAULT: "#0c1222",
          card: "#111a2e",
          muted: "#1a2540",
        },
        accent: {
          DEFAULT: "#22d3ee",
          dim: "#0891b2",
        },
      },
      backgroundImage: {
        grid: `linear-gradient(to right, rgba(34, 211, 238, 0.06) 1px, transparent 1px),
               linear-gradient(to bottom, rgba(34, 211, 238, 0.06) 1px, transparent 1px)`,
      },
      backgroundSize: {
        grid: "48px 48px",
      },
    },
  },
  plugins: [],
};
