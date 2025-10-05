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
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        'brand-cream': '#F5F5F0',
        'brand-teal': '#17B5B5',
        'brand-teal-dark': '#139292',
        'brand-teal-deep': '#0F6F6F',
        'brand-coral': '#FF6B6B',
        'brand-coral-deep': '#E85A5A',
        'brand-blush': '#FFE3DF',
        'brand-seafoam': '#E8FBFB',
        'brand-mist': '#F5FDFD',
        'brand-foam': '#FAFDFD',
        'brand-sand': '#FFF8F7',
        'brand-rose': '#F8B0A8',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'Helvetica Neue', 'Arial', 'sans-serif'],
        display: ['var(--font-inter)', 'Inter', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        'brand-lg': '0 30px 55px -25px rgba(23, 181, 181, 0.35)',
      },
    },
  },
  plugins: [],
}
export default config
