/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0A2A5E',
          dark: '#071E45',
          light: '#143F85',
        },
        slatebrand: '#5A5A5A',
        cream: {
          DEFAULT: '#FAF6EF',
          dark: '#F0EAE0',
        },
        gold: {
          DEFAULT: '#C9A227',
          light: '#DFBC4E',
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
