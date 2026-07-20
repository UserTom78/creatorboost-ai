/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        base: {
          DEFAULT: '#0E0F13',
          50: '#F7F7F8',
          100: '#E8E8EB',
          200: '#C6C7CF',
          300: '#9A9CA8',
          400: '#6B6E7E',
          500: '#44475A',
          600: '#2C2E3B',
          700: '#1E1F29',
          800: '#16181F',
          900: '#0E0F13'
        },
        coral: {
          DEFAULT: '#FF5A36',
          50: '#FFF1EC',
          100: '#FFE0D4',
          200: '#FFB79E',
          300: '#FF8D68',
          400: '#FF7350',
          500: '#FF5A36',
          600: '#E8431F',
          700: '#C1350F',
          800: '#8E2609',
          900: '#5C1806'
        },
        violet: {
          DEFAULT: '#7C5CFF',
          50: '#F1EEFF',
          100: '#E1DAFF',
          200: '#C3B6FF',
          300: '#A48EFF',
          400: '#8C72FF',
          500: '#7C5CFF',
          600: '#6440E8',
          700: '#4C2CC0',
          800: '#361D8E',
          900: '#221260'
        }
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace']
      },
      backgroundImage: {
        'gradient-record': 'linear-gradient(90deg, #FF5A36 0%, #7C5CFF 100%)',
        'gradient-record-soft': 'linear-gradient(135deg, rgba(255,90,54,0.15) 0%, rgba(124,92,255,0.15) 100%)'
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(255,255,255,0.06), 0 8px 30px -8px rgba(255,90,54,0.35)',
        card: '0 1px 0 rgba(255,255,255,0.04) inset, 0 20px 40px -24px rgba(0,0,0,0.6)'
      },
      borderRadius: {
        xl2: '1.25rem'
      },
      keyframes: {
        playhead: {
          '0%': { left: '0%' },
          '100%': { left: '100%' }
        },
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(8px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' }
        }
      },
      animation: {
        playhead: 'playhead 6s linear infinite',
        fadeUp: 'fadeUp 0.5s ease-out both'
      }
    }
  },
  plugins: []
}
