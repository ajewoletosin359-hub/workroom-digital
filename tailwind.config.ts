import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Light, editorial base with a deep indigo voice.
        ink: "#16195C", // headings
        body: "#3D4066", // paragraph text
        muted: "#6B6F8E",
        line: "#E4E5F0",
        paper: "#FFFFFF",
        mist: "#F6F6FB", // soft section background
        brand: {
          DEFAULT: "#4B22D6", // primary violet
          deep: "#2A0E8F",
          night: "#120A44",
          blue: "#2E5BFF",
          soft: "#EEEAFE", // pill background
        },
        go: {
          DEFAULT: "#12C98B", // action green (matches logo)
          dark: "#0EA568",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        container: "1200px",
      },
      borderRadius: {
        card: "6px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(22,25,92,0.06), 0 8px 24px -12px rgba(22,25,92,0.18)",
        lift: "0 18px 40px -18px rgba(42,14,143,0.35)",
      },
    },
  },
  plugins: [],
};

export default config;
