import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  darkMode: ["class", '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "var(--zpx-color-primary)",
          foreground: "var(--zpx-color-primary-foreground)",
        },
        secondary: {
          DEFAULT: "var(--zpx-color-secondary)",
          foreground: "var(--zpx-color-secondary-foreground)",
        },
        background: "var(--zpx-color-background)",
        foreground: "var(--zpx-color-foreground)",
        muted: {
          DEFAULT: "var(--zpx-color-muted)",
          foreground: "var(--zpx-color-muted-foreground)",
        },
        border: "var(--zpx-color-border)",
        destructive: {
          DEFAULT: "var(--zpx-color-destructive)",
          foreground: "var(--zpx-color-destructive-foreground)",
        },
      },
      borderRadius: {
        DEFAULT: "var(--zpx-radius-default)",
        sm: "var(--zpx-radius-sm)",
        md: "var(--zpx-radius-md)",
        lg: "var(--zpx-radius-lg)",
      },
    },
  },
  plugins: [],
};

export default config;
