/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        void: '#0B0F14',
        panel: '#121821',
        panel2: '#161D27',
        line: '#232C38',
        ink: {
          100: '#E8EDF2',
          300: '#AEB9C4',
          500: '#7C8896',
          700: '#4B5561',
        },
        amber: {
          DEFAULT: '#FFB454',
          dim: '#8A6A3C',
        },
        cyan: {
          DEFAULT: '#63D2C8',
          dim: '#3C7A74',
        },
        violet: {
          DEFAULT: '#B79CFF',
          dim: '#6B5B96',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"IBM Plex Sans"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      backgroundImage: {
        grid: 'linear-gradient(rgba(232,237,242,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(232,237,242,0.035) 1px, transparent 1px)',
      },
      backgroundSize: {
        grid: '36px 36px',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.25 },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
      },
      animation: {
        blink: 'blink 1.8s ease-in-out infinite',
        scan: 'scan 3s linear infinite',
      },
    },
  },
  plugins: [],
}
