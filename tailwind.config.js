/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'] },
      colors: {
        brand: { 50:'#f0fdf5',100:'#dcfce8',200:'#bbf7d1',300:'#86efad',400:'#4ade80',500:'#22c55e',600:'#0d7a3f',700:'#0a6233',800:'#0a4d2a',900:'#073d22' }
      }
    }
  },
  plugins: []
}
