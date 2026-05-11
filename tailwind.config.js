/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#6c5ce7',
          light: '#a29bfe',
          dark: '#5a4bd1',
        },
        accent: {
          green: '#00b894',
          orange: '#e17055',
          pink: '#fd79a8',
          blue: '#0984e3',
          yellow: '#fdcb6e',
          teal: '#00cec9',
        },
        dashboard: {
          bg: '#f4f6fb',
          card: '#ffffff',
          sidebar: '#ffffff',
          border: '#edf2f7',
        }
      },
      boxShadow: {
        card: '0 2px 12px rgba(108,92,231,0.08)',
        hover: '0 8px 28px rgba(108,92,231,0.18)',
      },
      borderRadius: {
        xl2: '16px',
        xl3: '20px',
      }
    },
  },
  plugins: [],
}
