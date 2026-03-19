import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "var(--global-color-palette-brand-50)",
          100: "var(--global-color-palette-brand-100)",
          500: "var(--global-color-palette-brand-500)",
          600: "var(--global-color-palette-brand-600)",
          700: "var(--global-color-palette-brand-700)",
        },
        surface: {
          page: "var(--theme-light-color-surface-page)",
          card: "var(--theme-light-color-surface-card)",
        },
        text: {
          primary: "var(--theme-light-color-text-primary)",
          secondary: "var(--theme-light-color-text-secondary)",
        },
      },
      boxShadow: {
        card: "var(--global-shadow-card)",
      },
      borderRadius: {
        card: "var(--global-radius-card)",
        pill: "var(--global-radius-pill)",
      },
    },
  },
};

export default config;
