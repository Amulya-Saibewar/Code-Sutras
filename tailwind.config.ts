import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./styles/**/*.{css}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#2563eb",
          fg: "#ffffff",
        },
      },
      boxShadow: {
        soft: "0 10px 30px rgba(2,6,23,0.08)",
      },
    },
  },
  plugins: [],
};
export default config;
