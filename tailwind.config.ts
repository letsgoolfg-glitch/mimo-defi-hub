import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.*"],
  theme: { extend: { colors: { primary: "#8B5CF6", accent: "#7C3AED", dark: { 900: "#0a0a0f", 800: "#12121a", 700: "#1a1a25", 600: "#222230" } } } },
  plugins: [],
};
export default config;
