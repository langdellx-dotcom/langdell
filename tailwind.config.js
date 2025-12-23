/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1a3a52',
        secondary: '#2196F3',
        accent: '#FF6B35',
        light: '#F5F7FA',
        dark: '#0D1B2A',
      },
    },
  },
  plugins: [],
}
