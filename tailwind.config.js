/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        mono: ['"Fira Code"', 'monospace'],
      },
      colors: {
        background: '#09090b', // Slate 950
        cardBg: '#0f0f13',
        cardBorder: 'rgba(255, 255, 255, 0.08)',
        accent: {
          indigo: '#6366f1',
          violet: '#8b5cf6',
          teal: '#14b8a6',
        }
      },
      animation: {
        'pulse-slow': 'pulse 8s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'grid-glow': 'radial-glow 10s ease infinite',
      },
      backgroundImage: {
        'noise': "url('/noise.png')", // optional overlay
      }
    },
  },
  plugins: [],
}
