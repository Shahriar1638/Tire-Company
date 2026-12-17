/** @type {import('tailwindcss').Config} */
// Centralized theme: every color/font below resolves to a CSS variable
// defined once in src/styles/tokens.css (switchable palettes/typography
// live in src/theme/theme.js and write those same variables at runtime).
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)', 'Barlow', 'IBM Plex Sans', 'sans-serif'],
        sans: ['var(--font-body)', 'IBM Plex Sans', 'Inter', 'sans-serif'],
        mono: ['IBM Plex Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        navy: 'rgb(var(--color-primary-rgb) / <alpha-value>)',
        graphite: 'rgb(var(--color-secondary-rgb) / <alpha-value>)',
        palegray: 'rgb(var(--color-surface-rgb) / <alpha-value>)',
        pagebg: 'rgb(var(--color-bg-rgb) / <alpha-value>)',
        burnt: {
          DEFAULT: 'rgb(var(--color-accent-rgb) / <alpha-value>)',
          hover: 'rgb(var(--color-accent-hover-rgb) / <alpha-value>)',
          text: 'rgb(var(--color-accent-text-rgb) / <alpha-value>)',
        },
      },
    },
  },
  plugins: [],
};
