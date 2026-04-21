/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#0f0f0f",
          elev: "#1a1a1a",
          card: "#262626",
        },
        fg: {
          DEFAULT: "#f5f1e8",
          muted: "#8a8578",
          dim: "#4a4739",
        },
        accent: {
          DEFAULT: "#e8ac53",
          warm: "#c76a3f",
        },
        line: "#2a2a2a",
      },
      fontFamily: {
        display: ["Fraunces", "Noto Serif JP", "serif"],
        sans: ["Inter", "Noto Sans JP", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "Consolas", "monospace"],
      },
      spacing: {
        safe: "env(safe-area-inset-bottom)",
      },
      keyframes: {
        eq: {
          "0%, 100%": { height: "25%" },
          "50%": { height: "100%" },
        },
      },
      animation: {
        eq: "eq 900ms ease-in-out infinite",
      },
    },
  },
  plugins: [
    ({ addUtilities }) => {
      addUtilities({
        ".pt-safe": {
          paddingTop: "env(safe-area-inset-top)",
        },
        ".pb-safe": {
          paddingBottom: "env(safe-area-inset-bottom)",
        },
        ".pl-safe": {
          paddingLeft: "env(safe-area-inset-left)",
        },
        ".pr-safe": {
          paddingRight: "env(safe-area-inset-right)",
        },
        ".mt-safe": {
          marginTop: "env(safe-area-inset-top)",
        },
        ".mb-safe": {
          marginBottom: "env(safe-area-inset-bottom)",
        },
        ".min-h-screen-safe": {
          minHeight: "calc(100vh - env(safe-area-inset-top) - env(safe-area-inset-bottom))",
        },
      });
    },
  ],
};
