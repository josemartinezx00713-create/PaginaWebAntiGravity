import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#0a0a0a',
        neonBlue: '#00f0ff',
        neonPurple: '#ff00ff',
        neonGreen: '#00ff00',
        neonGold: '#ffd700',
        cardBg: 'rgba(20, 20, 30, 0.8)',
      },
      fontFamily: {
        orbitron: ['var(--font-orbitron)', 'sans-serif'],
        roboto: ['var(--font-roboto-mono)', 'monospace'],
      },
      animation: {
        pulseFast: 'pulse 1s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        shake: 'shake 0.3s cubic-bezier(.36,.07,.19,.97) both',
      },
      keyframes: {
        shake: {
          '10%, 90%': { transform: 'translate3d(-1px, 0, 0)' },
          '20%, 80%': { transform: 'translate3d(2px, 0, 0)' },
          '30%, 50%, 70%': { transform: 'translate3d(-4px, 0, 0)' },
          '40%, 60%': { transform: 'translate3d(4px, 0, 0)' },
        }
      }
    },
  },
  plugins: [],
};

export default config;
