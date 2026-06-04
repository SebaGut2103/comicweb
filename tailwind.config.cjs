/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0a0a0a',
        foreground: '#fafafa',
        card: '#141414',
        primary: '#ef4444',
        secondary: '#facc15',
        accent: '#3b82f6',
        muted: '#262626',
        'muted-foreground': '#a3a3a3',
        border: '#404040',
        'comic-red': '#ef4444',
        'comic-yellow': '#facc15',
        'comic-blue': '#3b82f6',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Bangers', 'cursive'],
      },
    },
  },
  plugins: [],
}