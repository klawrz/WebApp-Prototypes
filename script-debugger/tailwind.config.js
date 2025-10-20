/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        siena: {
          purple: '#6B46C1',
          blue: '#4299E1',
          green: '#48BB78',
          orange: '#ED8936',
        }
      }
    },
  },
  plugins: [],
}
