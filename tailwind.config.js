/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  safelist: [
    'bg-accent',
    'bg-accent-soft',
    'bg-gold',
    'bg-gold-soft',
    'text-gold',
    'text-gold-soft',
    'ring-gold',
    'bg-status-normal',
    'bg-status-warning',
    'bg-status-high',
    'bg-status-critical',
    'bg-status-info',
    'text-status-normal',
    'text-status-warning',
    'text-status-high',
    'text-status-critical',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#080c18',
          900: '#0b1020',
          850: '#0e1424',
          800: '#131a2b',
          750: '#182036',
          700: '#1f2a44',
          600: '#2a3757',
        },
        status: {
          normal: '#22c55e',
          warning: '#f59e0b',
          high: '#fb923c',
          critical: '#ef4444',
          info: '#3b82f6',
        },
        accent: {
          DEFAULT: '#3b82f6',
          soft: '#60a5fa',
        },
        gold: {
          DEFAULT: '#d4a537',
          soft: '#e8c56b',
          deep: '#a67c1f',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(0,0,0,0.4), 0 1px 2px rgba(0,0,0,0.3)',
        glow: '0 0 0 1px rgba(59,130,246,0.35), 0 0 24px rgba(59,130,246,0.15)',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pulse-ring': {
          '0%': { boxShadow: '0 0 0 0 rgba(59,130,246,0.5)' },
          '70%': { boxShadow: '0 0 0 12px rgba(59,130,246,0)' },
          '100%': { boxShadow: '0 0 0 0 rgba(59,130,246,0)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.35s ease-out',
        'pulse-ring': 'pulse-ring 2s infinite',
      },
    },
  },
  plugins: [],
}
