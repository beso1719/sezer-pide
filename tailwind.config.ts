import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#1A120B",
        "bg-alt": "#241811",
        surface: "#2E1F14",
        primary: "#E2571C",
        "primary-2": "#C0392B",
        accent: "#F2A900",
        text: "#F5EBE0",
        muted: "#C9B8A8",
        light: "#FBF4EA",
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
      borderRadius: {
        "2xl": "1rem",
      },
    },
  },
  plugins: [],
};

export default config;
