/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9ff',
          500: '#1a365d',
          600: '#2c5282',
          700: '#2a4365',
        },
        secondary: {
          50: '#f0fff4',
          500: '#38a169',
          600: '#2f855a',
          700: '#276749',
        },
        gray: {
          50: '#f7fafc',
          100: '#edf2f7',
          200: '#e2e8f0',
          300: '#cbd5e0',
          400: '#a0aec0',
          500: '#718096',
          600: '#4a5568',
          700: '#2d3748',
          800: '#1a202c',
          900: '#171923',
        },
      },
      fontFamily: {
        'sans': ['PingFang SC', 'Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}