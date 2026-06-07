/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
      },
      boxShadow: {
        glow: "0 24px 80px -30px rgba(0, 86, 145, 0.55)",
        mint: "0 24px 70px -36px rgba(237, 40, 126, 0.38)",
        pink: "0 24px 70px -34px rgba(237, 40, 126, 0.52)",
        sunny: "0 24px 70px -38px rgba(255, 214, 0, 0.7)",
      },
      colors: {
        neuro: {
          blue: "#005691",
          navy: "#003153",
          pink: "#ed287e",
          magenta: "#cc3366",
          cyan: "#55dce5",
          yellow: "#ffd600",
          green: "#23a536",
          ink: "#222222",
        },
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translate3d(0, 0, 0) rotate(0deg)" },
          "50%": { transform: "translate3d(8px, -18px, 0) rotate(2deg)" },
        },
        "pulse-soft": {
          "0%, 100%": { transform: "scale(1)", opacity: "1" },
          "50%": { transform: "scale(1.04)", opacity: "0.88" },
        },
        "line-grow": {
          "0%, 100%": { transform: "scaleX(0.42)" },
          "50%": { transform: "scaleX(1)" },
        },
        shine: {
          "0%": { transform: "translateX(-140%)" },
          "100%": { transform: "translateX(140%)" },
        },
      },
      animation: {
        float: "float 5s ease-in-out infinite",
        "float-slow": "float-slow 7s ease-in-out infinite",
        "pulse-soft": "pulse-soft 2.8s ease-in-out infinite",
        "line-grow": "line-grow 2.8s ease-in-out infinite",
        shine: "shine 3.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
