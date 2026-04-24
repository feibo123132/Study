import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eff6ff",
          100: "#dbeafe",
          500: "#2f6df6",
          600: "#2563eb",
          700: "#1d4ed8"
        },
        ink: {
          900: "#101828",
          700: "#344054",
          500: "#667085"
        }
      },
      boxShadow: {
        soft: "0 14px 40px rgba(16, 24, 40, 0.08)",
        card: "0 8px 24px rgba(15, 23, 42, 0.06)"
      },
      gridTemplateColumns: {
        "24": "repeat(24, minmax(0, 1fr))"
      }
    }
  },
  plugins: []
};

export default config;
