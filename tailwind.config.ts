import type { Config } from "tailwindcss";
const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { ink: "#101322", violet: "#7867F5" }, boxShadow: { glow: "0 20px 80px rgba(120,103,245,.18)" } } },
  plugins: []
};
export default config;