import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0A0E15',
          900: '#0F141C',
          800: '#19202C',
          700: '#252D3D',
          600: '#3A4357',
          500: '#5B6479',
          400: '#8A92A4',
          300: '#B6BCC9',
        },
        cream: {
          50: '#FBF8F2',
          100: '#F5F0E6',
          200: '#EBE3D2',
          300: '#DDD2BB',
        },
        gold: {
          400: '#C19D54',
          500: '#A8823A',
          600: '#8B6A2C',
          700: '#6E5320',
        },
      },
      fontFamily: {
        serif: ['var(--font-fraunces)', 'Georgia', 'serif'],
        sans: ['var(--font-inter)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        'tightest': '-0.04em',
      },
      maxWidth: {
        '8xl': '88rem',
      },
    },
  },
  plugins: [],
};

export default config;
