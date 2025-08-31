/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Light Theme (Slate & Orange)
        dynamic: {
          slate: '#1F2933',
          orange: '#FF6B35',
          'off-white': '#F9F9F9',
          'steel-grey': '#4B5563',
          'soft-yellow': '#FFD580',
          'orange-light': '#FF8A5B',
          'orange-dark': '#E55529',
          'slate-light': '#334155',
          'steel-light': '#6B7280',
        },
        // Dark Theme (Luxury Gold & Black)
        luxury: {
          black: '#0C0C0C',
          gold: '#D4AF37',
          champagne: '#F1E3C6',
          white: '#FFFFFF',
          'gold-light': '#E8C547',
          'gold-dark': '#B8941F',
          'black-light': '#1A1A1A',
          'champagne-light': '#F7F0DD',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'float': 'float 8s ease-in-out infinite',
        'glow': 'glow 2.5s ease-in-out infinite',
        'lift': 'lift 0.3s ease-out forwards',
        'bounce-slow': 'bounce 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 25px rgba(255, 107, 53, 0.3)' },
          '50%': { boxShadow: '0 0 35px rgba(255, 107, 53, 0.5)' },
        },
        lift: {
          '0%': { transform: 'translateY(0px)' },
          '100%': { transform: 'translateY(-4px)' },
        },
        bounce: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
} 