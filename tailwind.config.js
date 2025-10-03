/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg': 'hsl(240, 10%, 3.9%)',
        'text': 'hsl(0, 0%, 98%)',
        'muted': 'hsl(240, 3.7%, 15.9%)',
        'accent': 'hsl(142, 76%, 36%)',
        'border': 'hsl(240, 3.7%, 20%)',
        'primary': 'hsl(262, 83%, 58%)',
        'surface': 'hsl(240, 5.9%, 10%)',
      },
      borderRadius: {
        'lg': '16px',
        'md': '10px',
        'sm': '6px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '40px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(262, 83%, 58%, 0.12)',
        'glow': '0 0 40px hsla(142, 76%, 36%, 0.4)',
      },
      animation: {
        'pulse-glow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'wave': 'wave 1s ease-in-out infinite',
      },
      keyframes: {
        wave: {
          '0%, 100%': { transform: 'scaleY(1)' },
          '50%': { transform: 'scaleY(0.5)' },
        },
      },
    },
  },
  plugins: [],
}