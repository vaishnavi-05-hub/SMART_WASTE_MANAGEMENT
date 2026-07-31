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
        gvmc: {
          navy: '#0B3C5D',
          blue: '#1D6F93',
          darkblue: '#06283D',
          green: '#107C41',
          emerald: '#13A10E',
          gold: '#D9B310',
          yellow: '#E5A600',
          red: '#D9381E',
          lightbg: '#F8FAFC',
          cardbg: '#FFFFFF',
          border: '#E2E8F0',
          text: '#0F172A',
          subtext: '#64748B',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
