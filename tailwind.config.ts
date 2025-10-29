import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0E1117",
        foreground: "#E0E0E0",
        primary: {
          DEFAULT: "#0070FF",
          foreground: "#FFFFFF",
        },
        secondary: {
          DEFAULT: "#1E2329",
          foreground: "#E0E0E0",
        },
        success: "#00C853",
        error: "#E53935",
        muted: {
          DEFAULT: "#1E2329",
          foreground: "#9E9E9E",
        },
        accent: {
          DEFAULT: "#0070FF",
          foreground: "#FFFFFF",
        },
        card: {
          DEFAULT: "#1E2329",
          foreground: "#E0E0E0",
        },
        border: "#2E3339",
      },
      borderRadius: {
        lg: "0.5rem",
        md: "calc(0.5rem - 2px)",
        sm: "calc(0.5rem - 4px)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
