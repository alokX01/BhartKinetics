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
        background: "#0e0e0e",
        surface: "#131313",
        "surface-container": "#1a1a1a",
        "surface-container-high": "#20201f",
        "surface-container-highest": "#262626",
        primary: "#86fea7",
        "primary-container": "#3bb668",
        secondary: "#d178ff",
        "secondary-container": "#9504d4",
        tertiary: "#7ce6ff",
        "text-primary": "#ffffff",
        "text-secondary": "#adaaaa",
        "text-muted": "#767575",
        "border-ghost": "rgba(72, 72, 71, 0.15)",
        "bk-primary": "#ab2d00",
        "bk-primary-dim": "#962700",
        "bk-primary-container": "#ff7851",
        "bk-on-primary": "#ffefeb",
        "bk-secondary": "#0253cd",
        "bk-secondary-dim": "#0048b5",
        "bk-secondary-container": "#c2d0ff",
        "bk-tertiary": "#006947",
        "bk-tertiary-dim": "#005c3d",
        "bk-surface": "#f9f6f5",
        "bk-surface-container-lowest": "#ffffff",
        "bk-surface-container-low": "#f3f0ef",
        "bk-surface-container": "#eae7e7",
        "bk-surface-container-high": "#e5e2e1",
        "bk-surface-container-highest": "#dfdcdc",
        "bk-on-surface": "#2f2e2e",
        "bk-on-surface-variant": "#5c5b5b",
        "bk-outline-variant": "#afacac",
        "bk-error": "#b31b25",
      },
      fontFamily: {
        heading: ["var(--font-heading)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 40px rgba(134, 254, 167, 0.08)",
        "glow-hover": "0 0 60px rgba(134, 254, 167, 0.15)",
      },
      borderRadius: {
        xl: "1.5rem",
      },
    },
  },
  plugins: [],
};
export default config;
