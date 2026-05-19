/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: { 50:'#eef4ff',100:'#dbe7ff',500:'#3b6fff',600:'#2554e6',700:'#1b3fb4',900:'#0b1e57' },
        ink: { 900:'#0a0f1f', 800:'#111a33', 700:'#1a2547' }
      },
      fontFamily: { sans: ['Inter','system-ui','sans-serif'] }
    }
  },
  plugins: []
}
