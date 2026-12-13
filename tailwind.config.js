/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        deep: '#09090B',
        light: '#FFFFFF',
        muted: '#A1A1AA',
        card: '#111111',
        border: '#27272A',
        gray: {
          100: '#F2F2F7',
          200: '#E5E5EA',
          800: '#262626',
          900: '#1A1A1A',
          950: '#0A0A0A',
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'sans-serif'],
      },
      animation: {},
      keyframes: {},
    },
  },
  plugins: [],
};
