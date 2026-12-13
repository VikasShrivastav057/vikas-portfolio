import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eff4ec",
          100: "#dfeadd",
          200: "#c1d8c2",
          300: "#a0c4a7",
          400: "#78aa85",
          500: "#528969",
          600: "#38684f",
          700: "#2b583f",
          800: "#224633",
          900: "#1a382d",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
