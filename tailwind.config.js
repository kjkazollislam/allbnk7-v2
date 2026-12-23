/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './admin.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#ecfdf5',
          100: '#d1fae5',
          200: '#a7f3d0',
          300: '#6ee7b7',
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
          800: '#065f46',
          900: '#064e3b',
        },
        body: '#f4f5f7',
        'admin-dark': '#0f172a',
        'admin-card': '#1e293b',
      },
      fontFamily: {
        bengali: ['"Noto Serif Bengali"', 'serif'],
      },
    },
  },
  plugins: [],
};
