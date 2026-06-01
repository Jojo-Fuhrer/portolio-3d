/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#030712',
          900: '#0a1628',
          800: '#0f2744',
          700: '#1a3a5c',
          600: '#234d73',
        },
        accent: {
          sky: '#7eb8da',
          gold: '#c9a962',
          ice: '#a8d4f0',
        },
      },
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body: ['Outfit', 'sans-serif'],
      },
      backgroundImage: {
        'luxury-gradient':
          'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(126, 184, 218, 0.15), transparent), radial-gradient(ellipse 60% 40% at 100% 50%, rgba(26, 58, 92, 0.4), transparent)',
      },
      boxShadow: {
        glass: '0 8px 32px rgba(0, 0, 0, 0.37), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
        glow: '0 0 60px rgba(126, 184, 218, 0.25)',
      },
    },
  },
  plugins: [],
}
