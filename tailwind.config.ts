import type { Config } from "tailwindcss";
import forms from "@tailwindcss/forms";

const config: Config = {
  content: [
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // font family
      fontFamily: {
        poppins: ["var(--font-poppins)", "sans-serif"],
      },

      // font weight
      fontWeight: {
        regular: "400",
      },

      // color variant
      colors: {
        // main color in level 500
        primary: {
          DEFAULT: "#6358DC",
          50: "#F2F1FC",
          100: "#E3E1FA",
          200: "#C6C3F4",
          300: "#AAA5EE",
          400: "#8E87E8",
          500: "#6358DC",
          600: "#4F45B0",
          700: "#3C3485",
          800: "#282359",
          900: "#15122E",
        },
        secondary: {
          DEFAULT: "#893976",
          50: "#FAF1F6",
          100: "#F4E3ED",
          200: "#E4BFD6",
          300: "#D39ABF",
          400: "#C276A7",
          500: "#893976",
          600: "#6D2E5E",
          700: "#522246",
          800: "#36172E",
          900: "#1B0B17",
        },
      },

      // border radius
      borderRadius: {
        none: "0",
        full: "9999px",
        sm: "4px",
        md: "8px",
        lg: "12px",
        xl: "16px",
      },
    },
  },
  plugins: [forms],
};
export default config;

