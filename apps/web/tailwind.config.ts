import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./src/app/**/*.{ts,tsx}", "./src/components/**/*.{ts,tsx}", "./src/lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" }
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "100% 50%" }
        }
      },
      animation: {
        "fade-up": "fade-up 700ms ease-out both",
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 10s ease infinite"
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: { DEFAULT: "#10B981", foreground: "#ffffff" },
        secondary: { DEFAULT: "#F97316", foreground: "#ffffff" },
        success: { DEFAULT: "#10B981", foreground: "#ffffff" },
        warning: { DEFAULT: "#F59E0B", foreground: "#111827" },
        destructive: { DEFAULT: "#EF4444", foreground: "#ffffff" }
      },
      boxShadow: {
        soft: "0 20px 60px -24px rgba(15, 23, 42, 0.24)",
        glow: "0 20px 50px -20px rgba(16, 185, 129, 0.35)"
      },
      borderRadius: {
        xl: "16px",
        "2xl": "20px",
        "3xl": "28px"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"]
      },
      backgroundImage: {
        "hero-gradient":
          "radial-gradient(circle at top left, rgba(16,185,129,0.18), transparent 40%), radial-gradient(circle at top right, rgba(249,115,22,0.12), transparent 34%), linear-gradient(180deg, rgba(248,250,252,1), rgba(241,245,249,1))"
      }
    }
  },
  plugins: []
};

export default config;