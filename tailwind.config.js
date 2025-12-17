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
          yellow: '#ECC156', // Header Color
          darkYellow: '#E5B034',
          orange: '#EE6F57', // Hero Gradient Start
          lightOrange: '#FCD19C', // Hero Gradient End
          pink: '#E85B6B', // Button/Accent
          lightBg: '#FDFCF6', 
          text: '#4A4A4A',
          heading: '#2C2C2C',
        }
      },
      fontFamily: {
        hand: ['"Patrick Hand"', 'cursive'], 
        sans: ['"Outfit"', 'sans-serif'],
      },
      backgroundImage: {
        'hero-pattern': "linear-gradient(135deg, #EE6F57 0%, #F4A261 100%)",
      },
      boxShadow: {
        'card': '0 10px 30px -5px rgba(0, 0, 0, 0.1)',
        'button': '0 4px 14px 0 rgba(232, 91, 107, 0.39)',
      }
    },
  },
  plugins: [],
}
