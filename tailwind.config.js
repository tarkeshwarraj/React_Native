/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./App/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      // Customizations go here
      colors: {
        primary: '#030014',
        secondary: '#151312',
        light: {
          100: "#D6C6FF",
          200: "#A8B5DB",
          300: "#9CA4AB",
        },
        dark: {
          100: "#221f3d",
          200: "#0f0d23",
        },
        accent: '#4B3DBF',
        lightText: '#E0E0E0',
        darkText: '#A0A0A0',
      }
    },
  },
  plugins: [],
}