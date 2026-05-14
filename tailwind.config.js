/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        orbitron: ['Audiowide', 'sans-serif'],
      },
      colors: {
        neon: {
          blue:   '#00d4ff',
          cyan:   '#00fff7',
          purple: '#7b2fff',
          green:  '#00ff9d',
        },
        dark: {
          900: '#020b18',
          800: '#041525',
          700: '#061a2e',
          600: '#0a2540',
        },
      },
      boxShadow: {
        'neon-sm':  '0 0 10px rgba(0,212,255,0.3)',
        'neon-md':  '0 0 20px rgba(0,212,255,0.4)',
        'neon-lg':  '0 0 40px rgba(0,212,255,0.25)',
        'card':     '0 24px 64px rgba(0,0,0,0.5), 0 0 80px rgba(0,212,255,0.05), inset 0 1px 0 rgba(255,255,255,0.05)',
      },
      backgroundImage: {
        'neon-gradient': 'linear-gradient(135deg, #00d4ff 0%, #7b2fff 100%)',
        'radial-glow':   'radial-gradient(ellipse 80% 60% at 20% -10%, rgba(0,212,255,0.08) 0%, transparent 60%)',
      },
      animation: {
        'spin-slow':   'spin 1s linear infinite',
        'pulse-dot':   'pulse-dot 2s ease-in-out infinite',
        'ticker':      'ticker 30s linear infinite',
        'fade-up':     'fadeUp 0.6s ease forwards',
        'fade-down':   'fadeDown 0.6s ease forwards',
        'fade-in':     'fadeIn 0.5s ease forwards',
      },
      keyframes: {
        'pulse-dot': {
          '0%,100%': { opacity: 1, transform: 'scale(1)' },
          '50%':     { opacity: 0.5, transform: 'scale(0.75)' },
        },
        'ticker': {
          from: { transform: 'translateX(0)' },
          to:   { transform: 'translateX(-50%)' },
        },
        'fadeUp': {
          from: { opacity: 0, transform: 'translateY(24px)' },
          to:   { opacity: 1, transform: 'translateY(0)' },
        },
        'fadeDown': {
          from: { opacity: 0, transform: 'translateY(-24px)' },
          to:   { opacity: 1, transform: 'translateY(0)' },
        },
        'fadeIn': {
          from: { opacity: 0 },
          to:   { opacity: 1 },
        },
      },
      borderColor: {
        'neon-glow': 'rgba(0,212,255,0.35)',
        'neon-dim':  'rgba(0,212,255,0.12)',
      },
    },
  },
  plugins: [],
}
