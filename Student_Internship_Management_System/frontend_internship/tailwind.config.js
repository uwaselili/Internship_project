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
          100: '#07729C',
          200: '#055270',
          300: '#033244',
          400: '#011218',
        },
        success: '#14EB38',
        error: '#EB1414',
      }
    },
  },
  plugins: [],
}
