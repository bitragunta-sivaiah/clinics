import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./sections/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0F5C4F",
          dark: "#0B4A40",
          light: "#1B7A69",
          50: "#EAF3F1",
        },
        secondary: "#F6EFE4",
        accent: {
          DEFAULT: "#E0A458",
          dark: "#C88A3D",
        },
        success: "#2F8F5B",
        warning: "#D98C3D",
        background: "#FBF9F5",
        card: "#FFFFFF",
        border: "#E7DFD0",
        muted: "#F1EAD9",
        ink: {
          DEFAULT: "#1B2420",
          soft: "#5B6560",
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-plex-mono)", "monospace"],
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
        "3xl": "2rem",
      },
      boxShadow: {
        soft: "0 4px 24px -4px rgba(27,36,32,0.08)",
        lift: "0 12px 32px -8px rgba(15,92,79,0.18)",
      },
      maxWidth: {
        content: "1240px",
      },
    },
  },
  plugins: [],
};
export default config;
