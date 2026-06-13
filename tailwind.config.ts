import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#FF8A26',
        cyan: { DEFAULT: '#06B6D4', 400: '#22D3EE', 500: '#06B6D4', 600: '#0891B2' },
        surface: { DEFAULT: '#0D1B2E', 2: '#0F2039', 3: '#111827' },
        'dt-border': '#1E3A5F',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Space Grotesk', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'neon-cyan': '0 0 20px rgba(6,182,212,0.3), 0 0 60px rgba(6,182,212,0.1)',
        'neon-orange': '0 0 20px rgba(255,138,38,0.3)',
        'neon-green': '0 0 20px rgba(34,197,94,0.3)',
      },
      backgroundImage: {
        'grid-pattern': `linear-gradient(rgba(6,182,212,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,0.03) 1px, transparent 1px)`,
      },
    },
  },
  plugins: [],
}

export default config
