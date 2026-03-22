export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#10B981",    // Emerald 500
        primaryDark: "#047857", // Emerald 700
        dark: "#111827",       // Gray 900
        darkGray: "#1F2937",   // Gray 800
        grayLight: "#F3F4F6",  // Gray 100
      },
      fontFamily: {
        sans: ["Cairo", "sans-serif"],
      },
      boxShadow: {
        'premium': '0 10px 40px -10px rgba(0,0,0,0.1)',
        'premium-hover': '0 20px 40px -10px rgba(16, 185, 129, 0.2)',
      }
    },
  },
  plugins: [],
}
