/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './content/**/*.{md,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Primary neutral scale , anchored on the Space Indigo / Blue Slate / Lavender Grey palette.
        ink: {
          DEFAULT: '#2B2D42',
          50: '#F6F7F9',
          100: '#EFF3F5', // Platinum
          200: '#DDE2E8',
          300: '#BDC6D1', // Pale Slate
          400: '#8D99AE', // Lavender Grey
          500: '#6B7386',
          600: '#5C6378', // Blue Slate
          700: '#454863',
          800: '#2B2D42', // Space Indigo
          900: '#1B1C2B',
          950: '#101019',
        },
        // Brass accent , used sparingly for premium emphasis (badges, focus, CTAs).
        brass: {
          50: '#FBF7EF',
          100: '#F3E7CE',
          200: '#E6D0A3',
          300: '#D6B677',
          400: '#C39F54',
          500: '#AC8740',
          600: '#8B6B32',
          700: '#6B5127',
        },
        paper: '#F7F8FA',
      },
      fontFamily: {
        display: ['var(--font-display)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.04em',
      },
      maxWidth: {
        '8xl': '90rem',
      },
      animation: {
        'fade-up': 'fadeUp 0.5s cubic-bezier(0.16,1,0.3,1) both',
        'fade-in': 'fadeIn 0.5s ease-out both',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
