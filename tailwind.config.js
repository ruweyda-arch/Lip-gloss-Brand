/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'rose-gold': '#b76e79',
        'rose-gold-light': '#e8c4c9',
        'rose-gold-dark': '#9a5a64',
        'soft-pink': '#f8e8ec',
        'nude': '#e8ddd6',
        'nude-dark': '#d4c4b8',
        'blush': '#f5d0d6',
        'champagne': '#f7f3ef',
      },
      fontFamily: {
        'display': ['Playfair Display', 'serif'],
        'body': ['DM Sans', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px rgba(183, 110, 121, 0.12)',
        'soft-lg': '0 10px 40px rgba(183, 110, 121, 0.15)',
        'card': '0 4px 24px rgba(0, 0, 0, 0.06)',
      },
    },
  },
  plugins: [],
}
