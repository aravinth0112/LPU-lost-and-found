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
          DEFAULT: '#f59e0b',
          hover: '#d97706',
        },
        secondary: '#0f172a',
        surface: '#ffffff',
        background: '#f8fafc',
        border: '#e2e8f0',
        danger: '#ef4444',
        text: {
          primary: '#0f172a',
          secondary: '#64748b',
        },
      },
      borderRadius: {
        'lg': '1rem',
        'md': '0.5rem',
        'sm': '0.375rem',
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'sm': '0 1px 2px 0 rgb(0 0 0 / 0.05)',
        'md': '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
        'lg': '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
      }
    },
  },
  plugins: [],
}
