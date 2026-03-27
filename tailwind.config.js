
// /** @type {import('tailwindcss').Config} */
// module.exports = {
//   content: [
//     "./src/**/*.{js,jsx,ts,tsx}",
//     "./public/index.html"
//   ],
//   theme: {
//     extend: {
//       colors: {
//         'brand': '#234b55',
//         'muted': '#66777c',
//         'accent': '#2f6b75',
//         'card-bg': '#ffffff',
//         'page-bg': '#f6fbfd',
//       },
//       fontFamily: {
//         'montserrat': ['Montserrat', 'sans-serif'],
//       },
//     },
//   },
//   plugins: [],
// }


// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand': '#234b55',
        'accent': '#2f6b75',
        'light-bg': '#f6fbfd',
      },
      fontFamily: {
        'montserrat': ['Montserrat', 'sans-serif'],
      },
    },
  },
  plugins: [],
}