import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  // next-themes adds "dark" class to <html>
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        aws: {
          // All colors map to CSS variables — both themes update these vars
          dark:            "var(--aws-bg)",
          navy:            "var(--aws-navy)",
          sidebar:         "var(--aws-sidebar)",
          "sidebar-hover": "var(--aws-sidebar-hover)",
          card:            "var(--aws-card)",
          border:          "var(--aws-border)",
          "border-light":  "var(--aws-border-light)",
          text:            "var(--aws-text)",
          "text-secondary":"var(--aws-text-secondary)",
          "text-muted":    "var(--aws-text-muted)",
          header:          "var(--aws-header)",
          "header-border": "var(--aws-header-border)",
          // Brand colours stay constant across themes
          orange:          "#ff9900",
          "orange-hover":  "#ec7211",
          blue:            "var(--aws-blue)",
          "blue-hover":    "var(--aws-blue-hover)",
          green:           "#2ecc71",
          red:             "#e74c3c",
          yellow:          "#f39c12",
          purple:          "#9b59b6",
        },
      },
      fontFamily: {
        sans:    ["'Space Grotesk'", "Inter", "system-ui", "-apple-system", "sans-serif"],
        heading: ["'Archivo'", "'Space Grotesk'", "sans-serif"],
        mono:    ["'Space Mono'", "Consolas", "Monaco", "'Courier New'", "monospace"],
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "fade-in":    "fadeIn 0.3s ease-in-out",
        "slide-in":   "slideIn 0.3s ease-out",
        "slide-up":   "slideUp 0.4s ease-out",
        blink:        "blink 1s step-end infinite",
      },
      keyframes: {
        fadeIn:  { "0%": { opacity: "0" }, "100%": { opacity: "1" } },
        slideIn: { "0%": { transform: "translateX(-10px)", opacity: "0" }, "100%": { transform: "translateX(0)", opacity: "1" } },
        slideUp: { "0%": { transform: "translateY(20px)", opacity: "0" }, "100%": { transform: "translateY(0)", opacity: "1" } },
        blink:   { "0%, 100%": { opacity: "1" }, "50%": { opacity: "0" } },
      },
      boxShadow: {
        "glow-orange": "0 0 12px rgba(255,153,0,0.25), 0 0 4px rgba(255,153,0,0.15)",
        "glow-blue":   "0 0 12px rgba(56,189,248,0.25), 0 0 4px rgba(56,189,248,0.15)",
        "card-soft":   "0 2px 12px rgba(0,0,0,0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
