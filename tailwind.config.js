/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Garlic Color Palette
        'garlic-white': '#F5F4EF',
        'deep-olive-green': '#2F3A2E',
        'charcoal-black': '#1E1E1E',
        'warm-beige': '#E6E1D6',
        'muted-orange': '#C76A2A',
        'sage-green': '#7A8F7A',
        // Legacy names for compatibility
        primary: {
          DEFAULT: '#C76A2A', // Muted Orange
          dark: '#B85A1A',
        },
        secondary: {
          DEFAULT: '#7A8F7A', // Sage Green
          dark: '#5A6F5A',
        },
        background: {
          light: '#F5F4EF', // Garlic White
          dark: '#1E1E1E', // Charcoal Black
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out',
        'fade-in-up': 'fadeInUp 0.8s ease-out',
        'fade-in-delay-1': 'fadeInUp 0.8s ease-out 0.2s both',
        'fade-in-delay-2': 'fadeInUp 0.8s ease-out 0.4s both',
        'fade-in-delay-3': 'fadeInUp 0.8s ease-out 0.6s both',
        'slide-in-left': 'slideInLeft 0.8s ease-out',
        'slide-in-right': 'slideInRight 0.8s ease-out',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-50px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(50px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
    },
  },
  plugins: [],
};
