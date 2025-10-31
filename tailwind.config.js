/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./design-system/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        // Dark Eco-Modern Palette
        'dark-bg-primary': '#0D0D0D',
        'dark-bg-secondary': '#161616',
        'accent-healthy': '#9EE493',
        'accent-warning': '#FFD580',
        'accent-recycle': '#FF8B94',
        'accent-interaction': '#89CFF0',
        'text-primary': '#F5F5F5',
        'text-secondary': '#A9A9A9',
        'border-dark': '#2C2C2C',
        'shadow-dark': 'rgba(0,0,0,0.5)',
        'glow-blue': '#89CFF0',
        // Legacy colors for backward compatibility
        'ly-bg': '#0D0D0D',
        'ly-bg-alt': '#161616',
        'ly-blue': '#89CFF0',
        'ly-coral': '#FF8B94',
        'ly-green': '#9EE493',
        'ly-yellow': '#FFD580',
        'ly-purple': '#AF52DE',
        'ly-shadow': 'rgba(0, 0, 0, 0.5)',
        'ly-text': '#F5F5F5',
        'ly-text-secondary': '#A9A9A9',
        'ly-text-tertiary': '#6B6B6B',
        'ly-border': '#2C2C2C',
        'ly-surface': '#161616',
        'ly-surface-elevated': '#1A1A1A'
      },
      fontFamily: {
        heading: ['Inter', 'sans-serif'],
        body: ['Manrope', 'sans-serif'],
        numbers: ['Inter', 'sans-serif']
      },
      borderRadius: {
        'fuzzy-sm': '12px',
        'fuzzy-md': '20px',
        'fuzzy-lg': '28px',
        'fuzzy-xl': '40px'
      },
      boxShadow: {
        'fuzzy': 'none',
        'glow-soft': 'none'
      }
    }
  },
  plugins: []
}
