/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        base: {
          DEFAULT: 'rgb(var(--c-base) / <alpha-value>)',
          panel: 'rgb(var(--c-panel) / <alpha-value>)',
          border: 'rgb(var(--c-border) / <alpha-value>)',
        },
        ink: {
          DEFAULT: 'rgb(var(--c-ink) / <alpha-value>)',
          dim: 'rgb(var(--c-ink-dim) / <alpha-value>)',
        },
        brand: {
          violet: '#7C5CFC',
          cyan: '#22D3EE',
        },
        amber: '#F5A623',
        emerald: '#34D399',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #7C5CFC 0%, #22D3EE 100%)',
        'aurora': 'radial-gradient(60% 60% at 30% 20%, rgba(124,92,252,0.35) 0%, rgba(124,92,252,0) 70%), radial-gradient(50% 50% at 80% 60%, rgba(34,211,238,0.25) 0%, rgba(34,211,238,0) 70%)',
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(0,0,0,0.37)',
        glow: '0 0 40px rgba(124,92,252,0.35)',
      },
      backdropBlur: {
        glass: '16px',
      },
    },
  },
  plugins: [],
};
