import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "var(--bg-page)",
        card: "var(--bg-card)",
        receipt: "var(--bg-receipt)",
        borderWarm: "var(--border-card)",
        ink: "var(--text-primary)",
        muted: "var(--text-muted)",
        amber: "var(--amber)",
        amberDark: "var(--amber-dark)"
      },
      fontFamily: {
        body: ["var(--font-body)", "sans-serif"],
        display: ["var(--font-display)", "serif"],
        mono: ["var(--font-mono)", "monospace"]
      },
      boxShadow: {
        soft: "0 18px 60px rgba(17, 17, 16, 0.07)",
        receipt: "0 14px 30px rgba(92, 91, 87, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
