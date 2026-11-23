/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],

  presets: [require("nativewind/preset")],
  darkMode: "class",

  theme: {
    extend: {
      colors: {
        cocoa: {
          50: "#FFF8F0",
          100: "#F4E6D7",
          200: "#E6CFB8",
          300: "#D0A780",
          400: "#C18A64",
          500: "#9D5E3D",
          600: "#855136",
          700: "#6B3F2B",
          800: "#533021",
          900: "#3A241C",
        },
      },
    },
  },
  plugins: [],
};
