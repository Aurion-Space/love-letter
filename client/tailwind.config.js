/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: '#2b1d25',
        muted: '#75606a',
        ivory: '#fffaf6',
        paper: '#fff1f4',
        rose: '#f7a8b8',
        'rose-dark': '#c33a5b',
        berry: '#7b2641',
        peach: '#ffd7bd',
        sage: '#95ad95',
        'sage-dark': '#516e55',
        brass: '#d7a75d',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Caveat', 'Georgia', 'serif'],
        typewriter: ['"Special Elite"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        subtle: '0 18px 55px rgba(31, 37, 35, 0.11)',
      },
    },
  },
  plugins: [],
};
