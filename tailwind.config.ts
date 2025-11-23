import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        regalGold: "#f2c46d",
        velvetRed: "#7d031b",
        velvetHighlight: "#b30f2d"
      },
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        body: ["var(--font-inter)", "sans-serif"]
      },
      boxShadow: {
        regal: "0 40px 120px rgba(242, 196, 109, 0.35)"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-20px)" }
        },
        shimmer: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" }
        },
        particleDrift: {
          "0%": {
            transform: "translate3d(0, 0, 0) scale(0.7)",
            opacity: "0.2"
          },
          "50%": { opacity: "0.5" },
          "100%": {
            transform: "translate3d(80px, -120px, 0) scale(1.2)",
            opacity: "0"
          }
        }
      },
      animation: {
        float: "float 12s ease-in-out infinite",
        shimmer: "shimmer 6s linear infinite",
        particle: "particleDrift 8s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
