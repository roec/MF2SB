/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        enterprise: {
          50: '#f7f9fc',
          100: '#eef2f7',
          500: '#2c5282',
          700: '#1a365d'
        }
      }
    }
  },
  plugins: []
};
