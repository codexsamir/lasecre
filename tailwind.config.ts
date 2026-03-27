import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ["var(--font-heading)"],
        body: ["var(--font-body)"]
      },
      colors: {
        brand: {
          slate: "rgb(var(--brand-slate) / <alpha-value>)",
          paper: "rgb(var(--brand-paper) / <alpha-value>)",
          accent: "rgb(var(--brand-accent) / <alpha-value>)",
          background: "rgb(var(--brand-background) / <alpha-value>)",
          ink: "rgb(var(--brand-ink) / <alpha-value>)"
        }
      },
      boxShadow: {
        soft: "0 16px 40px rgba(46, 58, 70, 0.09)"
      },
      transitionDuration: {
        900: "900ms"
      }
    },
  },
  plugins: [],
};
export default config;
