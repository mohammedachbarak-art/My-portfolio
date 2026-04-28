import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "glass-blue": "#D7ECFF",
        "glass-deep": "#0A1B33"
      },
      boxShadow: {
        glass: "0 20px 80px rgba(15, 23, 42, 0.18)"
      }
    }
  },
  plugins: [require("tailwindcss-animate")]
};

export default config;
