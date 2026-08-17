/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        midnight: '#081120',
        ocean: '#0ea5e9',
        sunset: '#fb7185',
        aurora: '#8b5cf6'
      }
    },
  },
  plugins: [],
}
