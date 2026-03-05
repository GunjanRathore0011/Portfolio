/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-bg': '#0f172a',
        'text-main': '#f8fafc',
        'text-muted': '#94a3b8',
        'accent-foodie': '#f59e0b',
        'accent-car': '#ef4444',
        'accent-dev': '#3b82f6',
      },
      fontFamily: {
        'sans': ['Inter', 'sans-serif'],
        'outfit': ['Outfit', 'sans-serif'],
      },
      backgroundColor: {
        'glass': 'rgba(255, 255, 255, 0.05)',
      },
      borderColor: {
        'glass': 'rgba(255, 255, 255, 0.1)',
      }
    },
  },
  plugins: [],
}
