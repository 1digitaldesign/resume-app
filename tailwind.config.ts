import type { Config } from 'tailwindcss'

export default {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        'quicksand': ['Quicksand', 'sans-serif'],
        'raleway': ['Raleway', 'sans-serif'],
      },
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        // Feminine Color Palette
        'rose-gold': {
          DEFAULT: '#B76E79',
          light: '#F7CAC9',
          dark: '#8B5A6B',
        },
        'lavender': {
          DEFAULT: '#E6E6FA',
          light: '#DDA0DD',
          dark: '#9370DB',
        },
        'blush': {
          DEFAULT: '#FFE4E1',
          light: '#FFB6C1',
          dark: '#DB7093',
        },
        'pearl': {
          DEFAULT: '#FDEEF4',
          light: '#FFF8DC',
          dark: '#F5DEB3',
        },
        'mint': {
          DEFAULT: '#F0FFF0',
          light: '#E0F2E9',
          dark: '#98FB98',
        },
        'coral': {
          DEFAULT: '#FF7F7F',
          light: '#FFCCCC',
        },
        // Legacy pastel palette for compatibility
        pastel: {
          pink: {
            primary: '#FFB6C1',
            light: '#FFCCCB',
            lighter: '#FFE4E1',
          },
          blue: {
            primary: '#DDA0DD',
            light: '#E6E6FA',
            lighter: '#F0F0FF',
          },
          yellow: {
            primary: '#FFF8DC',
            light: '#FEFCF0',
            lighter: '#FFFEF5',
          },
          green: {
            primary: '#F0FFF0',
            light: '#E0F2E9',
            lighter: '#F5FFF5',
          },
          purple: {
            primary: '#DDA0DD',
            light: '#E6E6FA',
            lighter: '#F0F0FF',
          },
          orange: {
            primary: '#FF7F7F',
            light: '#FFCCCC',
            lighter: '#FFE6E6',
          },
          gray: {
            100: '#FDEEF4',
            200: '#F7E8EA',
            300: '#D4A5B0',
            400: '#B76E79',
            500: '#8B5A6B',
          }
        },
      },
      boxShadow: {
        'feminine': '0 10px 15px -3px rgba(183, 110, 121, 0.1), 0 4px 6px -2px rgba(183, 110, 121, 0.05)',
        'feminine-lg': '0 20px 25px -5px rgba(183, 110, 121, 0.15), 0 10px 10px -5px rgba(183, 110, 121, 0.1)',
        'feminine-xl': '0 25px 50px -12px rgba(183, 110, 121, 0.2)',
        'glow': '0 0 20px rgba(183, 110, 121, 0.3)',
        'glow-lavender': '0 0 30px rgba(221, 160, 221, 0.4)',
        // Legacy
        'pastel': '0 4px 6px -1px rgba(183, 110, 121, 0.05), 0 2px 4px -1px rgba(183, 110, 121, 0.03)',
        'pastel-lg': '0 10px 15px -3px rgba(183, 110, 121, 0.05), 0 4px 6px -2px rgba(183, 110, 121, 0.03)',
      },
      backgroundImage: {
        'feminine-gradient': 'linear-gradient(135deg, #B76E79 0%, #DDA0DD 100%)',
        'feminine-soft': 'linear-gradient(135deg, #FFE4E1 0%, #F0F0FF 100%)',
        'feminine-pearl': 'linear-gradient(135deg, #FFF8DC 0%, #E0F2E9 100%)',
        'hexagon-pattern': 'radial-gradient(circle at 25px 25px, #F7E8EA 2px, transparent 2px), radial-gradient(circle at 75px 75px, #E6E6FA 2px, transparent 2px)',
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        // Legacy
        'pastel-gradient': 'linear-gradient(135deg, #FFF8DC 0%, #F0F0FF 50%, #E0F2E9 100%)',
        'pastel-card': 'linear-gradient(145deg, #FFFFFF 0%, #FDEEF4 100%)',
      },
      animation: {
        'floating': 'floating 6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite alternate',
        'hexagon-float': 'hexagon-float 20s linear infinite',
        'gentle-glow': 'gentle-glow 4s ease-in-out infinite',
        'bloom': 'bloom 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        'soft-bounce': 'soft-bounce 3s ease-in-out infinite',
        'shimmer': 'shimmer 3s linear infinite',
        'drift': 'drift 8s ease-in-out infinite',
      },
      keyframes: {
        floating: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'pulse-glow': {
          '0%': { boxShadow: '0 0 5px rgba(183, 110, 121, 0.5)' },
          '100%': { boxShadow: '0 0 20px rgba(183, 110, 121, 0.8)' },
        },
        'hexagon-float': {
          '0%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-10px) rotate(180deg)' },
          '100%': { transform: 'translateY(0px) rotate(360deg)' },
        },
        'gentle-glow': {
          '0%, 100%': { boxShadow: '0 0 10px rgba(221, 160, 221, 0.3)' },
          '50%': { boxShadow: '0 0 25px rgba(221, 160, 221, 0.6)' },
        },
        bloom: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.1)' },
        },
        'soft-bounce': {
          '0%, 100%': { transform: 'translateY(0) scale(1)' },
          '50%': { transform: 'translateY(-5px) scale(1.02)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        drift: {
          '0%, 100%': { transform: 'translateX(0) translateY(0)' },
          '25%': { transform: 'translateX(10px) translateY(-5px)' },
          '75%': { transform: 'translateX(-10px) translateY(5px)' },
        },
      },
      clipPath: {
        'hexagon': 'polygon(30% 0%, 70% 0%, 100% 50%, 70% 100%, 30% 100%, 0% 50%)',
      }
    },
  },
  plugins: [],
} satisfies Config