/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        wine: {
          50: '#fdf2f3',
          100: '#fce7e9',
          200: '#f9d2d7',
          300: '#f4adb6',
          400: '#ed7d8a',
          500: '#e14d61',
          600: '#cd2e47',
          700: '#ac223a',
          800: '#722F37', // Primary wine color
          900: '#5c1d23',
        },
        gold: {
          50: '#fefdf4',
          100: '#fefbe8',
          200: '#fef5c5',
          300: '#feea97',
          400: '#fdd858',
          500: '#D4AF37', // Primary gold color
          600: '#c19b1f',
          700: '#a17c1a',
          800: '#85651c',
          900: '#71541c',
        },
      },
      fontFamily: {
        'serif': ['Playfair Display', 'Georgia', 'serif'],
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
