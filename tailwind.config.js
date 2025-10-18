export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        serif: ["Playfair Display", "serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui"],
      },
    },
    colors: {
      brand: {
        primary: "#FDC400", // Primary color (yellow)
        secondary: "#7B29DD", // Secondary color (purple) - sesuaikan jika ada HEX spesifik dari Figma
      },
      text: "#1E1E1E", // Text color
      white: "#FFFFFF",
      lavender: "#EDDDFF", // EDD DFF (lavender)
      sky: "#DBEFFF", // DBEFFF (soft blue)
      gray: "#E0E3E5", // E0E3E5 (neutral gray)
      pink: "#FFDBDF", // FFDBDF
      peach: "#FFE8DB", // FFE8DB
    },
  },
  plugins: [],
};
