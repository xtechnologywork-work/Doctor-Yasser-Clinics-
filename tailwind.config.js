/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#102A43',
        deep: '#123C45',
        teal: { DEFAULT: '#2B7A78', dark: '#21615F', light: '#8FC3BE' },
        sage: '#E7F0ED',
        ivory: '#F8F7F4',
        ink: '#18232E',
        muted: '#697783',
      },
      fontFamily: {
        display: ['"Manrope Variable"', '"IBM Plex Sans Arabic"', 'system-ui', 'sans-serif'],
        sans: ['"Inter Variable"', '"IBM Plex Sans Arabic"', 'system-ui', 'sans-serif'],
        arabic: ['"IBM Plex Sans Arabic"', 'system-ui', 'sans-serif'],
      },
      maxWidth: { site: '1440px' },
      transitionTimingFunction: { out: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    },
  },
  plugins: [],
};
