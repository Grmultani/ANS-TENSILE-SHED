/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0284C7',
          dark: '#0369A1',
          light: '#0EA5E9',
        },
        slatebrand: '#334155',
        cream: {
          DEFAULT: '#F4FBF8',
          dark: '#E6F5EE',
        },
        gold: {
          DEFAULT: '#10B981',
          light: '#34D399',
        },
        whatsapp: {
          DEFAULT: '#25D366',
          dark: '#1EBE5B',
        },
      },
      fontFamily: {
        heading: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        premium: '0 20px 50px -12px rgba(10, 42, 94, 0.14)',
        card: '0 10px 30px -10px rgba(10, 42, 94, 0.09)',
      },
    },
  },
  plugins: [],
}
