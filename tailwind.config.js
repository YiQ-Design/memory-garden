/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      keyframes: {
        memoryFlicker: {
          '0%, 100%': { opacity: '0.42', transform: 'translate3d(0, 0, 0) scale(1)' },
          '12%': { opacity: '0.92', transform: 'translate3d(-1px, 1px, 0) scale(1.02)' },
          '26%': { opacity: '0.24', transform: 'translate3d(2px, -1px, 0) scale(0.99)' },
          '39%': { opacity: '1', transform: 'translate3d(-2px, -1px, 0) scale(1.03)' },
          '63%': { opacity: '0.36', transform: 'translate3d(1px, 2px, 0) scale(1)' },
          '78%': { opacity: '0.84', transform: 'translate3d(-1px, 0, 0) scale(1.01)' },
        },
      },
      animation: {
        memoryFlicker: 'memoryFlicker 900ms steps(2, end) infinite',
      },
    },
  },
  plugins: [],
};
