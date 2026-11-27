import type { Config } from "tailwindcss";

// Semua warna membaca CSS variable (src/index.css) supaya light/dark mode cukup mengganti variable.
const token = (name: string) => `rgb(var(--c-${name}) / <alpha-value>)`;

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: token("background"),
        surface: token("surface"),
        primary: { DEFAULT: token("primary"), hover: token("primary-hover"), ink: token("primary-ink") },
        secondary: token("secondary"),
        success: { DEFAULT: token("success"), ink: token("success-ink"), on: token("on-success") },
        danger: { DEFAULT: token("danger"), on: token("on-danger") },
        ink: token("ink"),
        muted: token("muted"),
        line: { DEFAULT: token("line"), strong: token("line-strong") },
      },
      fontFamily: {
        sans: ['"Inter Variable"', "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      borderRadius: { card: "14px", control: "10px" },
      boxShadow: {
        card: "0 1px 2px 0 rgb(15 23 42 / 0.04)",
        lift: "0 8px 24px -8px rgb(15 23 42 / 0.12)",
        modal: "0 24px 56px -16px rgb(15 23 42 / 0.28)",
      },
      transitionDuration: { 250: "250ms" },
      transitionTimingFunction: { soft: "cubic-bezier(0.4, 0, 0.2, 1)" },
      keyframes: {
        pageIn: { from: { opacity: "0", transform: "translateY(4px)" }, to: { opacity: "1", transform: "none" } },
        toastIn: { from: { opacity: "0", transform: "translateY(8px)" }, to: { opacity: "1", transform: "none" } },
      },
      animation: {
        "page-in": "pageIn 200ms cubic-bezier(0.4, 0, 0.2, 1)",
        "toast-in": "toastIn 200ms cubic-bezier(0.4, 0, 0.2, 1)",
      },
    },
  },
  plugins: [],
} satisfies Config;
