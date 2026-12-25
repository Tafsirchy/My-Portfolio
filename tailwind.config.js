/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: {
          DEFAULT: 'var(--canvas)',
          dark: '#0F1117',
        },
        surface: {
          DEFAULT: 'var(--surface)',
          elevated: 'var(--surface-elevated)',
          hover: 'var(--surface-hover)',
          border: 'var(--surface-border)',
        },
        obsidian: {
          DEFAULT: '#181A20',
          pure: '#101216',
        },
        graphite: {
          DEFAULT: '#5A606E',
          muted: '#8A909E',
        },
        primary: {
          accent: '#0F766E',
          hover: '#115E59',
          subtle: 'rgba(15, 118, 110, 0.10)',
        },
        terracotta: {
          DEFAULT: '#E06D53',
          hover: '#C8563D',
          subtle: 'rgba(224, 109, 83, 0.10)',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
    },
  },
  plugins: [],
};
