const pine={50:'#eff7f2',100:'#d9ede3',200:'#b1dbc9',300:'#82c7ab',400:'#56b191',500:'#308466',600:'#14674f',700:'#10513f',800:'#103f34',900:'#10332b',950:'#081e19'};
const clay={50:'#fff5ec',100:'#ffe7d5',200:'#ffcaaa',300:'#ffa77a',400:'#fa8255',500:'#d95d30',600:'#b54119',700:'#933417',800:'#702c18',900:'#542619',950:'#35160d'};
const defaultTheme = require('tailwindcss/defaultTheme');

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
        brand: pine, indigo: pine, purple: clay,
        gray: {
          50: '#f5f3eb',
          100: '#eeede4',
          200: '#d8d9ce',
          300: '#d4d4d8',
          400: '#a1a1aa',
          500: '#71717a',
          600: '#52525b',
          700: '#3f3f46',
          800: '#27272a',
          900: '#18181b',
          950: '#0e0e11',
        },
        // Dark surfaces tuned to a deep, editorial canvas.
        slate: {
          50: '#f5f3eb',
          100: '#eeede4',
          200: '#d8d9ce',
          300: '#d4d4d8',
          400: '#a1a1aa',
          500: '#71717a',
          600: '#52525b',
          700: '#2a2a2e',
          800: '#1c1c1f',
          900: '#121214',
          950: '#0b0b0d',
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

