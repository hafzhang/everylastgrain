/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        // Warm desert "paper" palette
        sand: {
          bg: "#f7f1e6",
          surface: "#fffdf8",
          card: "#fbf7ee",
          border: "#e3d6c0",
          ink: "#2a2118",
          muted: "#6f6252",
          faint: "#9a8c78",
          accent: "#b45309",
          accentDeep: "#92400e",
          accentSoft: "#fef3c7",
          band: "#2a2118",
          bandText: "#f7f1e6",
        },
        rarity: {
          common: "#3f6212",
          uncommon: "#0f766e",
          rare: "#1d4ed8",
          epic: "#7e22ce",
          legendary: "#b45309",
        },
      },
      fontFamily: {
        sans: [
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
        body: [
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
      maxWidth: {
        content: "48rem",
      },
    },
  },
  plugins: [],
};
