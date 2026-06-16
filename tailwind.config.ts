import type { Config } from "tailwindcss";

/**
 * Özeray "Yatırım Rehberi" tasarım sistemi.
 * Premium emlak hissiyatı: derin gece-mavisi zemin, şampanya/altın aksan,
 * Akdeniz turkuazı vurgular. Cam (glassmorphism) panelleri için yumuşak tonlar.
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0A0F1A", // ana zemin
          800: "#0E1626",
          700: "#13203A",
          600: "#1B2C4A",
        },
        champagne: {
          DEFAULT: "#C9A35B", // altın aksan
          light: "#E4C98A",
          dark: "#A8843F",
        },
        aqua: {
          DEFAULT: "#5FD3C4", // Akdeniz turkuazı
          deep: "#2BA89B",
        },
        cloud: "#F4F1EA", // sıcak beyaz metin
        muted: "#9AA6B8",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(201,163,91,0.35), 0 0 28px -6px rgba(201,163,91,0.45)",
        "glow-aqua": "0 0 0 1px rgba(95,211,196,0.4), 0 0 30px -6px rgba(95,211,196,0.5)",
        card: "0 18px 50px -20px rgba(0,0,0,0.7)",
      },
      backgroundImage: {
        "ink-radial":
          "radial-gradient(1200px 600px at 50% -10%, #1B2C4A 0%, #0E1626 45%, #0A0F1A 100%)",
        "champagne-line":
          "linear-gradient(90deg, transparent, rgba(201,163,91,0.6), transparent)",
      },
      keyframes: {
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(201,163,91,0.45)" },
          "50%": { boxShadow: "0 0 32px 6px rgba(201,163,91,0.18)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "gradient-pan": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
      },
      animation: {
        "pulse-glow": "pulse-glow 2.6s ease-in-out infinite",
        shimmer: "shimmer 2.2s linear infinite",
        "gradient-pan": "gradient-pan 14s ease infinite",
      },
    },
  },
  plugins: [],
};

export default config;
