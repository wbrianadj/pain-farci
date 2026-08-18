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
          DEFAULT: '#F5821F',
          dark: '#E06E0A',
          light: '#FFA552',
        },
        secondary: {
          DEFAULT: '#8B2E1F',
          dark: '#6E2418',
          light: '#A84A3A',
        },
        dark: {
          DEFAULT: '#3D2314',
          light: '#5C3A26',
        },
        cream: {
          DEFAULT: '#FAFAF7',
          dark: '#F0EFE8',
        },
      },
      fontFamily: {
        display: ['"Archivo Black"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}