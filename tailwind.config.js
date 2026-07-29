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
        ink: {
          DEFAULT: '#1B2A4A',
          50: '#EEF1F7',
          100: '#D6DCEA',
          200: '#AEBAD5',
          300: '#8697C0',
          400: '#5E75AB',
          500: '#3B5296',
          600: '#2B3E77',
          700: '#1B2A4A',
          800: '#141F38',
          900: '#0D1526',
        },
        gold: {
          DEFAULT: '#D9A441',
          50: '#FBF3E3',
          100: '#F6E4C1',
          200: '#EFD097',
          300: '#E7BB6D',
          400: '#DFA744',
          500: '#D9A441',
          600: '#B8842A',
          700: '#8C6520',
          800: '#5F4416',
          900: '#33240C',
        },
        paper: '#FAF8F3',
        ash: '#6B7280',
      },
      fontFamily: {
        display: ['var(--font-fraunces)', 'Georgia', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'stamp-ring': 'radial-gradient(circle, transparent 60%, currentColor 61%, currentColor 63%, transparent 64%)',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out both',
        'fade-in': 'fadeIn 0.8s ease-out both',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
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
