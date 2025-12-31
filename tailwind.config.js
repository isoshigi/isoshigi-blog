/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './app/**/*.{vue,js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'base-dark': '#050a07',
        'base-green': '#0d1f16',
        'base-panel': '#142920',
        'neon-lime': '#ccff00',
        'neon-green': '#39ff14',
        'accent-orange': '#ff6600',
        'alert-red': '#ff3333',
        'text-dim': '#e0eec0',
      },
      fontFamily: {
        'display': ['"Orbitron"', 'sans-serif'],
        'body': ['"Noto Sans JP"', 'sans-serif'],
        'mono': ['"Share Tech Mono"', 'monospace'],
      },
      boxShadow: {
        'neon-lime': '0 0 5px rgba(204, 255, 0, 0.5), 0 0 10px rgba(204, 255, 0, 0.3)',
        'neon-orange': '0 0 5px rgba(255, 102, 0, 0.5), 0 0 10px rgba(255, 102, 0, 0.3)',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}
