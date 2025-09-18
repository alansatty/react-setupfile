// tailwind.config.js
const {heroui} = require("@heroui/theme");
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./node_modules/@heroui/theme/dist/components/(button|ripple|spinner).js",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#1bd1d8", // main primary color
          foreground: "#1bd1d8", // text color on primary bg
        },
      },
    },
    fontFamily: {
      sans: ["Poppins", "sans-serif"], // 🔑 default font
    },
  
  },
 
  darkMode: "class",
  plugins: [heroui()],
  
};


