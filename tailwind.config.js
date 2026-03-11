/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      boxShadow: {
        neon: '0 0 0 1px rgba(148, 163, 184, 0.12), 0 20px 45px rgba(15, 23, 42, 0.45)',
      },
      colors: {
        midnight: '#07111f',
        panel: '#0f1b2d',
        panelSoft: '#14253c',
      },
      backgroundImage: {
        grid: 'radial-gradient(circle at center, rgba(96, 165, 250, 0.16) 0, rgba(96, 165, 250, 0) 58%)',
      },
    },
  },
  plugins: [],
}
