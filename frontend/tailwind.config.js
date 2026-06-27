/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0d9488", // Teal 600
          light: "#14b8a6",  // Teal 500
          dark: "#0f766e",   // Teal 700
        },
        accent: {
          DEFAULT: "#059669", // Emerald 600
        },
        success: {
          DEFAULT: "#10b981", // Emerald 500
        },
        warning: {
          DEFAULT: "#f59e0b", // Amber
        },
        danger: {
          DEFAULT: "#ef4444", // Red 500
        },
        sidebar: "#f0fdfa", // Teal 50
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

