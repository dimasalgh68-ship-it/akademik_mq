/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#206BC4',
          dark: '#1B4F91',
          light: '#EBF3FC',
        },
      },
    },
  },
  plugins: [],
};
