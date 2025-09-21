/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(200, 80%, 50%)',
        accent: 'hsl(30, 90%, 60%)',
        bg: 'hsl(210, 30%, 8%)',
        surface: 'hsl(210, 20%, 12%)',
        'surface-light': 'hsl(210, 20%, 16%)',
        'text-primary': 'hsl(210, 20%, 95%)',
        'text-secondary': 'hsl(210, 15%, 70%)',
        'text-muted': 'hsl(210, 15%, 50%)',
        border: 'hsl(210, 20%, 20%)',
      },
      borderRadius: {
        'lg': '1rem',
        'md': '0.625rem',
        'sm': '0.375rem',
      },
      spacing: {
        'xl': '2rem',
        'lg': '1.5rem',
        'md': '1rem',
        'sm': '0.5rem',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(210, 20%, 0%, 0.3)',
        'card-hover': '0 8px 24px hsla(210, 20%, 0%, 0.4)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}