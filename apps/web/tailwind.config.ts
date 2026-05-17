import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx,mdx}', '../../packages/ui/src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eef2ff',
          100: '#e0e7ff',
          500: '#3a57c4',
          600: '#2e46a5',
          700: '#243781',
          900: '#1a2552',
        },
        accent: {
          50: '#fdf8f3',
          400: '#dcae87',
          500: '#c9956b',
          700: '#8a6336',
          900: '#5a3f25',
        },
        cream: '#fdfaf5',
        ink: '#1a2552',
      },
      fontFamily: {
        sans: ['"Noto Sans SC"', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['"Noto Serif SC"', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(26,37,82,0.04), 0 8px 24px rgba(26,37,82,0.06)',
        card: '0 1px 2px rgba(26,37,82,0.04), 0 16px 40px rgba(26,37,82,0.08)',
      },
    },
  },
  plugins: [],
};

export default config;
