module.exports = {
  content: [
    "./App.js",
    "./pages/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        pink: {
          100: '#ffe4e6',
          200: '#fbcfe8',
        },
        purple: {
          100: '#f3e8ff',
          200: '#e9d5ff',
        },
      },
    },
  },
  plugins: [],
};
