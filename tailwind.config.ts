import type { Config } from 'tailwindcss';

export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fdf6f2',
          100: '#fbe9e3',
          500: '#a55c3a',
          600: '#8e4a2f',
          700: '#6f3a23',
        },
      },
      boxShadow: {
        luxe: '0 20px 60px rgba(15, 23, 42, 0.16)',
      },
    },
  },
  plugins: [],
} satisfies Config;
