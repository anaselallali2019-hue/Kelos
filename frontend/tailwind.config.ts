import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f3f6ff",
          100: "#e1e8ff",
          200: "#c4d2ff",
          300: "#9eb2ff",
          400: "#7187ff",
          500: "#4f5cff",
          600: "#3e44f0",
          700: "#3336c6",
          800: "#2b2f9c",
          900: "#262a7c"
        }
      }
    }
  },
  plugins: []
} satisfies Config;
