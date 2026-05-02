/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Syne', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        accent: {
          green:  '#00d4aa',
          indigo: '#6366f1',
          red:    '#ef4444',
          yellow: '#f59e0b',
          purple: '#8b5cf6',
          violet: '#818cf8',
        },
        dark: {
          bg:       '#040711',
          surface:  '#0b0f1e',
          surface2: '#111728',
          border:   'rgba(255,255,255,0.065)',
          muted:    '#5c6680',
          text:     '#e8eaf6',
        },
        light: {
          bg:       '#f0f2fa',
          surface:  '#ffffff',
          surface2: '#eef1fc',
          border:   'rgba(0,0,0,0.08)',
          muted:    '#8892b0',
          text:     '#1a1d2e',
        },
      },
      animation: {
        'float':      'float 3.5s ease-in-out infinite',
        'pulse-dot':  'pulseDot 1.6s ease infinite',
        'shimmer':    'shimmer 1.5s infinite',
        'fade-in':    'fadeIn 0.35s ease',
        'slide-in':   'slideIn 0.35s cubic-bezier(0.34,1.56,0.64,1)',
        'toast-in':   'toastIn 0.35s cubic-bezier(0.34,1.56,0.64,1)',
      },
      keyframes: {
        float:      { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-5px)' } },
        pulseDot:   { '0%,100%': { opacity: 1 }, '50%': { opacity: 0.3 } },
        shimmer:    { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
        fadeIn:     { from: { opacity: 0, transform: 'translateY(10px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
        slideIn:    { from: { opacity: 0, transform: 'translateX(20px)' }, to: { opacity: 1, transform: 'translateX(0)' } },
        toastIn:    { from: { opacity: 0, transform: 'translateX(20px) scale(0.95)' }, to: { opacity: 1, transform: 'translateX(0) scale(1)' } },
      },
      backdropBlur: { xs: '2px' },
      boxShadow: {
        'glow-green':  '0 0 28px rgba(0,212,170,0.18)',
        'glow-red':    '0 0 28px rgba(239,68,68,0.18)',
        'glow-indigo': '0 0 28px rgba(99,102,241,0.25)',
      },
    },
  },
  plugins: [],
}
