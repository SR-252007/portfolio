/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F4EFE3',
        gold: {
          DEFAULT: '#C8A75E',
          light: '#DFC78B',
          dark: '#9D7F3D',
        },
        burgundy: {
          DEFAULT: '#5B0E1A',
          light: '#7A1A29',
          dark: '#3D0811',
        },
        navy: {
          DEFAULT: '#0D1B3D',
          light: '#162957',
          deep: '#081229',
        },
        emerald: {
          royal: '#0F4D46',
          light: '#166B61',
          dark: '#0A3530',
        },
        charcoal: '#1E1E1E',
      },
      fontFamily: {
        display: ['"Cinzel"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        royal: '0 24px 60px -15px rgba(13, 27, 61, 0.35)',
        gold: '0 0 28px rgba(200, 167, 94, 0.32)',
        'gold-sm': '0 0 14px rgba(200, 167, 94, 0.25)',
      },
    },
  },
  plugins: [],
};
