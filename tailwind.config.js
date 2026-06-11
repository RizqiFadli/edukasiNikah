/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50:  "#f0fdf4",
          100: "#dcfce7",
          500: "#22c55e",   // Hijau utama
          600: "#16a34a",
          700: "#15803d",
        },
        accent: {
          400: "#facc15",   // Kuning gold
          500: "#f59e0b",   // Oranye aksen
        },
        nu: {
          green: "#00703c", // Hijau NU
          gold:  "#c8a84b", // Gold NU
        }
      },
      fontFamily: {
        sans: ["Plus Jakarta Sans", "sans-serif"],
      },
    },
  },
  plugins: [],
}