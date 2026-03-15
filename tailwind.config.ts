import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        aws: {
          // OLED-optimised dark palette (from UI/UX Pro Max skill — Dark Mode OLED)
          dark: "#020617",         // true OLED black background
          navy: "#0f172a",         // primary surface (was #232f3e)
          sidebar: "#0a0e1a",      // sidebar bg (deeper)
          "sidebar-hover": "#0f172a",
          orange: "#ff9900",
          "orange-hover": "#ec7211",
          blue: "#38bdf8",         // sky-400 — better contrast on OLED dark
          "blue-hover": "#0ea5e9",
          card: "#0f172a",         // card bg (was #1a2332)
          border: "#1e293b",       // border (was #2d3748)
          "border-light": "#334155",
          text: "#f1f5f9",         // slate-100 — brighter on OLED (was #d5d5d5)
          "text-secondary": "#94a3b8", // slate-400
          "text-muted": "#475569",     // slate-600
          success: "#1d8348",
          "success-bg": "#0d2818",
          error: "#c0392b",
          "error-bg": "#2c0d0d",
          warning: "#d68910",
          "warning-bg": "#2c1f00",
          info: "#1a6fa0",
          "info-bg": "#0d1f2c",
          green: "#2ecc71",
          red: "#e74c3c",
          yellow: "#f39c12",
          purple: "#9b59b6",
          header: "#0a0e1a",
          "header-border": "#1e293b",
        },
      },
      // Fonts recommended by UI/UX Pro Max skill: Archivo + Space Grotesk for portfolio;
      // Inter for dashboards/admin panels
      fontFamily: {
        sans: ["'Space Grotesk'", "Inter", "system-ui", "-apple-system", "sans-serif"],
        heading: ["'Archivo'", "'Space Grotesk'", "sans-serif"],
        mono: ["'Space Mono'", "Consolas", "Monaco", "'Courier New'", "monospace"],
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "spin-slow": "spin 3s linear infinite",
        "fade-in": "fadeIn 0.3s ease-in-out",
        "slide-in": "slideIn 0.3s ease-out",
        "slide-up": "slideUp 0.4s ease-out",
        blink: "blink 1s step-end infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideIn: {
          "0%": { transform: "translateX(-10px)", opacity: "0" },
          "100%": { transform: "translateX(0)", opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
      },
      backgroundImage: {
        "aws-gradient": "linear-gradient(135deg, #0a0e1a 0%, #020617 100%)",
        "card-gradient": "linear-gradient(135deg, #0f172a 0%, #0a0e1a 100%)",
        "orange-gradient": "linear-gradient(135deg, #ff9900 0%, #ec7211 100%)",
      },
      boxShadow: {
        // Skill-recommended: minimal glow effects
        "glow-orange": "0 0 12px rgba(255,153,0,0.25), 0 0 4px rgba(255,153,0,0.15)",
        "glow-blue": "0 0 12px rgba(56,189,248,0.25), 0 0 4px rgba(56,189,248,0.15)",
        "glow-green": "0 0 12px rgba(34,197,94,0.25), 0 0 4px rgba(34,197,94,0.15)",
        "card-dark": "0 4px 24px rgba(0,0,0,0.6)",
      },
    },
  },
  plugins: [],
};

export default config;
