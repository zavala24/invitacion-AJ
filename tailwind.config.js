/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        theme: {
          bg: "var(--color-bg)",
          primary: "var(--color-primary)",
          accent: "var(--color-accent)",
          text: "var(--color-text)",
        }
      },
      fontFamily: {
        callem: ['Callem', 'cursive'],
        heading: ['"Playfair Display"', 'serif'],
        body: ['"Montserrat"', 'sans-serif'],
      }
    },
  },
  plugins: [],
}