import type { Config } from "tailwindcss";

const config: Config = {
  // 1. Tell Tailwind where to look for classes
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // 2. Define the "Cosmic" Color Palette
      colors: {
        primary: {
          DEFAULT: "#6D28D9", // Deep Royal Purple
          light: "#8B5CF6",
          dark: "#4C1D95",
        },
        accent: {
          gold: "#F59E0B",    // Sun/Star Gold
          silver: "#94A3B8",
        },
        space: {
          900: "#0B0E14",     // Deep Space Black
          800: "#161B22",     // Dark UI Surface
        },
      },
      // 3. Add Custom Animations for the AI Chatbot
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      },
    },
  },
  plugins: [],
};

export default config;