/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#FFF6EC',
          50: '#FFFDFA',
          100: '#FFF6EC',
          200: '#FCEBD8'
        },
        ink: {
          DEFAULT: '#2B1D14',
          soft: '#5A4636'
        },
        tomato: {
          DEFAULT: '#FF5A3C',
          dark: '#E8431F',
          light: '#FFE4DB'
        },
        mango: {
          DEFAULT: '#FFB627',
          dark: '#F2960C',
          light: '#FFF1D2'
        },
        basil: {
          DEFAULT: '#2D6A4F',
          dark: '#1F4D3A',
          light: '#DCEFE4'
        },
        raspberry: {
          DEFAULT: '#E8437A',
          dark: '#C22C60',
          light: '#FCE1EA'
        }
      },
      fontFamily: {
        display: ['"Baloo 2"', 'ui-rounded', 'system-ui', 'sans-serif'],
        body: ['Manrope', 'system-ui', 'sans-serif'],
        mono: ['"Space Mono"', 'ui-monospace', 'monospace']
      },
      borderRadius: {
        card: '1.75rem',
        chip: '1rem'
      },
      boxShadow: {
        card: '0 8px 24px -8px rgba(43, 29, 20, 0.18)',
        stamp: '0 2px 0 rgba(43, 29, 20, 0.08)',
        pop: '0 12px 32px -10px rgba(255, 90, 60, 0.45)'
      },
      backgroundImage: {
        'sunset-gradient': 'linear-gradient(135deg, #FF5A3C 0%, #FFB627 100%)',
        'sunset-gradient-soft': 'linear-gradient(135deg, #FFE4DB 0%, #FFF1D2 100%)',
        'ticket-edge':
          'radial-gradient(circle at 0 50%, transparent 8px, #FFF6EC 8.5px)'
      },
      keyframes: {
        'stamp-slam': {
          '0%': { transform: 'scale(2.2) rotate(-18deg)', opacity: '0' },
          '60%': { transform: 'scale(0.92) rotate(-8deg)', opacity: '1' },
          '100%': { transform: 'scale(1) rotate(-8deg)', opacity: '1' }
        },
        'pop-in': {
          '0%': { transform: 'scale(0.85)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' }
        },
        'wiggle': {
          '0%, 100%': { transform: 'rotate(-4deg)' },
          '50%': { transform: 'rotate(4deg)' }
        },
        'float-up': {
          '0%': { transform: 'translateY(6px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        }
      },
      animation: {
        'stamp-slam': 'stamp-slam 0.45s cubic-bezier(.2,1.4,.4,1) forwards',
        'pop-in': 'pop-in 0.25s ease-out forwards',
        'wiggle': 'wiggle 0.6s ease-in-out infinite',
        'float-up': 'float-up 0.3s ease-out forwards'
      }
    }
  },
  plugins: []
}
