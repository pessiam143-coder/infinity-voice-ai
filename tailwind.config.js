/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'iva-bg':      '#080C18',
        'iva-card':    '#0F1428',
        'iva-cyan':    '#00D4FF',
        'iva-purple':  '#BD93F9',
        'iva-pink':    '#FF6B9D',
        'iva-green':   '#50FA7B',
        'iva-orange':  '#FFB347',
        'iva-red':     '#FF4444',
      },
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        mono:    ['Space Mono', 'monospace'],
        body:    ['DM Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
