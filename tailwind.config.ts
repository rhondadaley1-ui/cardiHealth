import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          teal: '#17B5B5',
          coral: '#FF6F61',
          cream: '#F5F5F0',
          dark: '#1A1A1A',
          muted: '#4A4F55',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 18px -2px rgba(0,0,0,0.08)',
      },
      backgroundImage: {
        'hero-image': "url('/images/hero-woman-striped.jpg')",
        'overlay-gradient':
          'linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55))',
      },
    },
  },
  plugins: [],
}
export default config
