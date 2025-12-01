/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'premium-black': '#1F2937',
        'premium-white': '#FFFFFF',
        'premium-blue': '#2563EB',
        'premium-dark': '#F3F4F6',
        'premium-light': '#E5E7EB',
        'premium-gray': '#9CA3AF',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px #2563EB, 0 0 10px #2563EB, 0 0 15px #2563EB' },
          '100%': { boxShadow: '0 0 10px #2563EB, 0 0 20px #2563EB, 0 0 30px #2563EB, 0 0 40px #2563EB' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
    },
  },
  plugins: [],
}

