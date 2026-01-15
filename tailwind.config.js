module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  // theme: {
  //   extend: {},
  // },
  
  safelist: [
    'backdrop-blur', 
    'backdrop-blur-md', 
    'backdrop-blur-lg', 
    'backdrop-blur-xl',
    'bg-opacity-10', 
    'bg-opacity-15', 
    'bg-opacity-20',
    'bg-white/10', 
    'bg-white/15'
  ],
  theme: {
    extend: {},
  },
  plugins: [],

  // plugins: [],
}
