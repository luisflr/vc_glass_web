/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          deep: '#0a0e0f',
          night: '#0e1416',
          elev: '#131b1d',
          card: '#182124',
        },
        teal: {
          DEFAULT: '#2dd4c5',
          bright: '#4fe8d8',
          deep: '#0fa89a',
        },
        ink: {
          DEFAULT: '#f5f7f7',
          mute: '#a8b3b5',
          soft: '#6c7679',
        },
        line: {
          DEFAULT: 'rgba(255,255,255,0.08)',
          soft: 'rgba(255,255,255,0.04)',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'Times New Roman', 'serif'],
        sans: ['Manrope', '-apple-system', 'sans-serif'],
      },
      animation: {
        'slow-zoom': 'slowZoom 18s ease-in-out infinite alternate',
        'rise': 'rise 1s cubic-bezier(.16,.84,.3,1) both',
        'pulse-dot': 'pulseDot 2s ease-in-out infinite',
        'scroll-beam': 'scrollBeam 2.5s ease-in-out infinite',
        'wa-pulse': 'waPulse 2.5s ease-out infinite',
      },
      keyframes: {
        slowZoom: { to: { transform: 'scale(1.15)' } },
        rise: {
          from: { opacity: '0', transform: 'translateY(28px)' },
          to: { opacity: '1', transform: 'none' },
        },
        pulseDot: {
          '0%,100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '.4', transform: 'scale(.85)' },
        },
        scrollBeam: {
          '0%,100%': { opacity: '.3', transform: 'scaleY(.6)' },
          '50%': { opacity: '1', transform: 'scaleY(1)' },
        },
        waPulse: {
          '0%': { boxShadow: '0 10px 30px -5px rgba(37,211,102,.5), 0 0 0 0 rgba(37,211,102,.55)' },
          '70%': { boxShadow: '0 10px 30px -5px rgba(37,211,102,.5), 0 0 0 18px rgba(37,211,102,0)' },
          '100%': { boxShadow: '0 10px 30px -5px rgba(37,211,102,.5), 0 0 0 0 rgba(37,211,102,0)' },
        },
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(.16,.84,.3,1)',
      },
      maxWidth: {
        shell: '1320px',
      },
    },
  },
  plugins: [],
};
