/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'trading-bg': '#1e1e1e',
        'trading-panel': '#2d2d2d',
        'trading-border': '#404040',
        'trading-text': '#d1d4dc',
        'trading-green': '#26a69a',
        'trading-red': '#ef5350',
      }
    },
  },
  plugins: [],
}
