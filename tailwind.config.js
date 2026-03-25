export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#10B981",
        primaryDark: "#047857",
        primaryLight: "#D1FAE5",
        primaryUltraLight: "#F0FDF4",
        dark: "#111827",
        darkGray: "#1F2937",
        grayLight: "#F3F4F6",
        grayMid: "#E5E7EB",
      },
      fontFamily: {
        sans: ["Cairo", "Inter", "sans-serif"],
        arabic: ["Cairo", "sans-serif"],
        latin: ["Inter", "sans-serif"],
      },
      boxShadow: {
        'premium': '0 10px 40px -10px rgba(0,0,0,0.08)',
        'premium-hover': '0 20px 50px -10px rgba(16, 185, 129, 0.25)',
        'card': '0 4px 24px rgba(0,0,0,0.06)',
        'card-hover': '0 12px 40px rgba(16, 185, 129, 0.18)',
        'glow': '0 0 30px rgba(16, 185, 129, 0.3)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      backgroundImage: {
        'green-gradient': 'linear-gradient(135deg, #10B981 0%, #047857 100%)',
        'soft-gradient': 'linear-gradient(135deg, #F0FDF4 0%, #ECFDF5 50%, #D1FAE5 100%)',
        'hero-gradient': 'linear-gradient(135deg, #F0FDF4 0%, #ffffff 60%, #ECFDF5 100%)',
      },
      animation: {
        'float': 'float 4s ease-in-out infinite',
        'pulse-green': 'pulse-green 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
