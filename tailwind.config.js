/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        forest: {
          950: '#050906',
          900: '#09120b',
          850: '#0e1b11',
          800: '#132417',
          700: '#1c3322',
          600: '#27462f',
        },
        olive: {
          950: '#0c1209',
          900: '#141f10',
          800: '#1f2f19',
          700: '#2e4326',
          500: '#4f6f3f',
        },
        brand: {
          50: '#f3fee7',
          100: '#e2fccb',
          200: '#c6f89c',
          300: '#a3e635',
          400: '#84cc16',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
          800: '#065f46',
          900: '#064e3b',
          950: '#022c22',
        },
        slate: {
          850: '#111d14',
          900: '#09120b',
          950: '#050906',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'glow-emerald': '0 0 32px -8px rgba(16, 185, 129, 0.35)',
        'glow-lime': '0 0 28px -6px rgba(163, 230, 53, 0.28)',
        'glass': '0 20px 50px -15px rgba(0, 0, 0, 0.7)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
