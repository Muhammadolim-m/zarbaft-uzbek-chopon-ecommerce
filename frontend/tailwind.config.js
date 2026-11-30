/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        emerald: {
          deep: '#072920',
          royal: '#0B3B2E',
          luxury: '#145340',
        },
        cream: {
          DEFAULT: '#FBF8F1',
          warm: '#F5EFE2',
        },
        sand: {
          DEFAULT: '#E8DEC8',
          dark: '#D4C5A3',
        },
        gold: {
          DEFAULT: '#C6A45C',
          light: '#DFC487',
          dark: '#A8873D',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
