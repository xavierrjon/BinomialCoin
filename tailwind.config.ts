import type { Config } from 'tailwindcss';

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Paleta oficial do Binomial Lab
        white: '#FFFFFF',
        graylight: {
          DEFAULT: '#F4F6F9',
          soft: '#EEF1F6',
        },
        navy: {
          DEFAULT: '#0B1E3D', // azul marinho — cor primária
          light: '#16294B',
          dark: '#071630',
        },
        bluedark: {
          DEFAULT: '#14345C', // azul escuro — secundária
          light: '#1B4272',
        },
        bluemedium: {
          DEFAULT: '#2E6FE0', // azul médio — accent / interativo
          hover: '#255ABF',
          light: '#EAF1FD',
        },
        gold: {
          DEFAULT: '#D4A72C',
          light: '#F0D998',
          dark: '#9C7A1B',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.5rem',
      },
      boxShadow: {
        card: '0 2px 8px 0 rgba(11, 30, 61, 0.06)',
        'card-hover': '0 8px 24px 0 rgba(11, 30, 61, 0.10)',
        focus: '0 0 0 3px rgba(46, 111, 224, 0.35)',
      },
      backgroundImage: {
        // motivo estrutural: grade de "pontos" inspirada no Galton board / triângulo de Pascal
        'dot-grid':
          'radial-gradient(circle, rgba(46,111,224,0.16) 1px, transparent 1px)',
      },
      backgroundSize: {
        'dot-grid': '20px 20px',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'coin-flip': {
          '0%': { transform: 'rotateY(0deg)' },
          '100%': { transform: 'rotateY(720deg)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.5s ease-out both',
        'coin-flip': 'coin-flip 0.9s cubic-bezier(0.45, 0, 0.55, 1) infinite',
      },
    },
  },
  plugins: [],
} satisfies Config;
