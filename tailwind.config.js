/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./design-system/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        'ly-bg': '#FAFAFA',
        'ly-bg-alt': '#F7F3FF',
        'ly-blue': '#AEB8FF',
        'ly-coral': '#FFB6A3',
        'ly-green': '#BFFFA5',
        'ly-yellow': '#FFF6A5',
        'ly-purple': '#C7A6FF',
        'ly-shadow': 'rgba(0, 0, 0, 0.08)',
        'ly-text': '#1A1A1A'
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        numbers: ['Satoshi', 'sans-serif']
      },
      borderRadius: {
        'fuzzy-sm': '12px',
        'fuzzy-md': '20px',
        'fuzzy-lg': '28px',
        'fuzzy-xl': '40px'
      },
      boxShadow: {
        'fuzzy': '0 8px 32px rgba(0,0,0,0.08)',
        'glow-soft': '0 0 15px rgba(255,200,255,0.25), 0 0 40px rgba(200,220,255,0.15)'
      }
    }
  },
  plugins: []
}
