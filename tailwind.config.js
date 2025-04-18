/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#4F6BFF',
          light: '#7A8FFF',
          dark: '#354DBA'
        },
        secondary: {
          DEFAULT: '#FF6B6B',
          light: '#FF9999',
          dark: '#CC4D4D'
        },
        background: '#F5F7FF',
        surface: '#FFFFFF',
        text: {
          primary: '#333333',
          secondary: '#666666',
          disabled: '#999999'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif']
      }
    },
  },
  plugins: [],
} 