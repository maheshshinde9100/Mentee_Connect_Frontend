const ocean={50:"#eef5ff",100:"#dceaff",200:"#bcd6ff",300:"#95bcff",400:"#75a7ff",500:"#427eee",600:"#2860d4",700:"#204fbd",800:"#193f92",900:"#142d5c",950:"#0a1834"};
const defaultTheme = require("tailwindcss/defaultTheme");
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Segoe UI', ...defaultTheme.fontFamily.sans],
      },
      colors: {
        brand: ocean, indigo: ocean, purple: ocean,
        gray: {
          50: '#f3f6fb',
          100: '#eaf0f8',
          200: '#dae2ef',
          300: '#d4d4d8',
          400: '#a1a1aa',
          500: '#607088',
          600: '#52525b',
          700: '#3f3f46',
          800: '#27272a',
          900: '#0e1e39',
          950: '#0e0e11',
        },
        // Dark surfaces tuned to a deep, editorial canvas.
        slate: {
          50: '#f3f6fb',
          100: '#eaf0f8',
          200: '#dae2ef',
          300: '#d4d4d8',
          400: '#a1a1aa',
          500: '#607088',
          600: '#52525b',
          700: '#233451',
          800: '#111f35',
          900: '#091323',
          950: '#060e1d',
        },
      },
      borderRadius: {
        xl: '0.75rem',
        '2xl': '1rem',
        '3xl': '1.25rem',
      },
      boxShadow: {
        sm: '0 1px 2px 0 rgb(0 0 0 / 0.04)',
        DEFAULT: '0 1px 3px 0 rgb(0 0 0 / 0.06), 0 1px 2px -1px rgb(0 0 0 / 0.06)',
        md: '0 2px 6px -1px rgb(0 0 0 / 0.07), 0 2px 4px -2px rgb(0 0 0 / 0.05)',
        lg: '0 8px 24px -8px rgb(0 0 0 / 0.10), 0 3px 8px -4px rgb(0 0 0 / 0.05)',
        xl: '0 16px 40px -12px rgb(0 0 0 / 0.14)',
        '2xl': '0 24px 60px -16px rgb(0 0 0 / 0.18)',
        'inner': 'inset 0 1px 2px 0 rgb(0 0 0 / 0.05)',
      },
      keyframes: {
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.25s ease-out both',
        'fade-up': 'fade-up 0.35s ease-out both',
      },
    },
  },
  plugins: [],
};
