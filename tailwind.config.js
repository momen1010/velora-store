/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#E11D70",
          light: "#FFF9FA",
          dark: "#BE185D",
        },
        velora: {
          pink: "#C2557A",
          plum: "#4A2C3A",
          blush: "#FFF9FA",
          muted: "#8C6F7B",
          line: "#F3D5DD",
        },
      },
    },
  },
  plugins: [],
};