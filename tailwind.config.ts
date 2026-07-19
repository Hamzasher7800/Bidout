import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // BidOut brand palette (from Figma variables)
        primary: {
          DEFAULT: "#0D9648",
          dark: "#0A7A3B",
          light: "#12B457",
          soft: "#E7F5EE",
          softer: "#F1FAF5",
        },
        secondary: {
          DEFAULT: "#0D1139",
          light: "#2A2F5C",
        },
        gray: {
          1: "#FBFBFB",
          2: "#F1F1F1",
          3: "#B8B8B8",
          4: "#959595",
        },
        ink: "#1C1C1C",
        danger: "#E5484D",
        line: "#EAEAEA",
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 4px 24px -8px rgba(13, 17, 57, 0.10)",
        soft: "0 2px 12px -4px rgba(13, 17, 57, 0.08)",
        pop: "0 12px 40px -8px rgba(13, 17, 57, 0.18)",
      },
      borderRadius: {
        xl: "12px",
        "2xl": "16px",
        "3xl": "20px",
      },
      keyframes: {
        "fade-in": {
          from: { opacity: "0", transform: "translateY(4px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "slide-in": {
          from: { transform: "translateX(-100%)" },
          to: { transform: "translateX(0)" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.25s ease-out",
        "slide-in": "slide-in 0.25s ease-out",
      },
    },
  },
  plugins: [],
};

export default config;
