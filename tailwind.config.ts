import type { Config } from "tailwindcss";
const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: { colors: {
    background: "#0E0E10", surface: "#1A1A1D", elevated: "#242428",
    accent: "#7C5CFF", success: "#34D399", muted: "#8E8E93", line: "#2C2C30"
  }, borderRadius: { xl: "12px", "2xl": "16px" } } },
  plugins: []
};
export default config;
