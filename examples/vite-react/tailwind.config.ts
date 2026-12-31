import type { Config } from "tailwindcss";
import uiConfig from "../../packages/react/tailwind.config";

const config: Config = {
  presets: [uiConfig],
  content: [
    "./index.html",
    "./src/**/*.{ts,tsx}",
    "../../packages/react/src/**/*.{ts,tsx}",
  ],
};

export default config;
