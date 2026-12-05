import forms from '@tailwindcss/forms';
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./scripts/**/*.mjs', './src/js/**/*.js'],
  theme: {
    container: { center: true, padding: { DEFAULT: '1.25rem', sm: '1.5rem', lg: '2.5rem' }, screens: { '2xl': '1280px' } },
    extend: {
      colors: {
        navy: { 50: '#eef2f8', 100: '#d6dfeb', 200: '#aebdd2', 700: '#17396a', 800: '#0a2a55', 900: '#011f44', 950: '#00142e' },
        // Navy-led palette: accents use the logo navy family; 400 stays light for use on dark backgrounds.
        brand: { 50: '#eef2f8', 100: '#d6dfeb', 200: '#aebdd2', 400: '#8fb0dc', 500: '#123a6b', 600: '#0b2f5e', 700: '#06244a' },
        accent: { 500: '#123a6b' },
        mist: '#f3f5f8',
        line: '#dde2e8',
        ink: '#011f44',
        muted: '#5e6977',
      },
      fontFamily: {
        sans: ['Poppins', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['Poppins', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      borderRadius: { lg: '0.375rem', xl: '0.375rem', '2xl': '0.375rem', '3xl': '0.5rem' },
      boxShadow: {
        soft: '0 1px 2px rgba(1,31,68,.05), 0 12px 32px -16px rgba(1,31,68,.18)',
        lift: '0 30px 60px -30px rgba(0,20,46,.45)',
      },
      backgroundImage: {
        'hero-wash': 'linear-gradient(#f3f5f8,#f3f5f8)',
        'soft-wash': 'linear-gradient(#f3f5f8,#f3f5f8)',
      },
      keyframes: {
        rise: { from: { opacity: '0', transform: 'translateY(14px)' }, to: { opacity: '1', transform: 'none' } },
        drift: { from: { transform: 'scale(1.08)' }, to: { transform: 'scale(1)' } },
      },
      animation: {
        rise: 'rise .9s cubic-bezier(.2,.7,.2,1) both',
        drift: 'drift 8s ease-out forwards',
      },
    },
  },
  plugins: [forms],
};
