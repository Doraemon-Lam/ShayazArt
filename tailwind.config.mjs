/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Warm, bright studio palette
        'gallery-bg': '#fffaf4',
        'gallery-surface': '#fff0e8',
        'gallery-card': '#ffffff',
        'gallery-border': '#f2d8cf',
        'gallery-text': '#513f43',
        'gallery-text-muted': '#8c747a',
        'gallery-accent': '#f48478',
        'gallery-accent-hover': '#ee6e63',
        'gallery-accent-dim': '#d88982',
        'gallery-peach': '#ffc9a9',
        'gallery-pink': '#ffd9e3',
        'gallery-sky': '#bfe4ee',
        'gallery-yellow': '#ffe7a6',
      },
      fontFamily: {
        sans: ['Nunito', 'Noto Sans SC', 'system-ui', 'sans-serif'],
        display: ['"M PLUS Rounded 1c"', 'Noto Sans SC', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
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
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
};
