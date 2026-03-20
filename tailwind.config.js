/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    fontFamily: {
      display: ['"Playfair Display"', 'serif'],
      body: ['"Inter"', 'sans-serif'],
    },
    extend: {
      colors: {
        brown: {
          100: '#F5F5F0', // Alabaster
          200: '#EAEAE5',
          700: '#2A2A2A', // Charcoal
          800: '#1A1A1A', // Deep Charcoal
          900: '#0F0F11', // Obsidian
        },
        clay: {
          700: '#333333',
        },
      },
    },
  },
  plugins: [require('@tailwindcss/forms')],
};