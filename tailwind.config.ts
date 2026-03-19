import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    "./services/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        border: "#d6deeb",
        input: "#d6deeb",
        ring: "#183153",
        background: "#f4f7fb",
        foreground: "#112033",
        primary: {
          DEFAULT: "#0f5a92",
          foreground: "#ffffff"
        },
        secondary: {
          DEFAULT: "#dfe8f4",
          foreground: "#112033"
        },
        muted: {
          DEFAULT: "#eaf0f8",
          foreground: "#5e738d"
        },
        accent: {
          DEFAULT: "#c8e4ff",
          foreground: "#0f3557"
        },
        card: {
          DEFAULT: "#ffffff",
          foreground: "#112033"
        },
        success: {
          DEFAULT: "#15803d",
          soft: "#dcfce7"
        },
        danger: {
          DEFAULT: "#dc2626",
          soft: "#fee2e2"
        },
        warning: {
          DEFAULT: "#b45309",
          soft: "#ffedd5"
        }
      },
      borderRadius: {
        lg: "1rem",
        md: "0.8rem",
        sm: "0.65rem"
      },
      boxShadow: {
        panel: "0 24px 60px -28px rgba(15, 53, 87, 0.35)"
      },
      backgroundImage: {
        "hero-grid":
          "radial-gradient(circle at top, rgba(15, 90, 146, 0.18), transparent 40%), linear-gradient(135deg, rgba(255,255,255,0.96), rgba(234,240,248,0.92))"
      }
    }
  },
  plugins: []
};

export default config;
