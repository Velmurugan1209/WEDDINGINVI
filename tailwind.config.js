/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', '"Playfair Display"', "Georgia", "serif"],
        body: ['"DM Sans"', '"Manrope"', "system-ui", "sans-serif"],
      },
      colors: {
        /* Flat names so @apply and dev HMR resolve utilities reliably */
        ocean: "#164D63",
        "ocean-deep": "#173D50",
        turquoise: "#58B9C0",
        "ivory-warm": "#FFF9F0",
        sand: "#E8D8BE",
        champagne: "#C6A36A",
        "sunset-peach": "#E8A48D",
        midnight: "#182B39",
        skydeep: "#164D63",
        skybrand: "#58B9C0",
      },
      boxShadow: {
        soft: "0 20px 50px rgba(22, 77, 99, 0.12)",
        luxury: "0 24px 60px rgba(24, 43, 57, 0.18)",
      },
    },
  },
  plugins: [],
};