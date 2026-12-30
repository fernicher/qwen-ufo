/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#151815',
          soft: '#3A443D',
          muted: '#5B665E',
          faint: '#747E76',
        },
        paper: {
          DEFAULT: '#F3EFE5',
          light: '#FAF8F2',
          deep: '#E7E0D2',
          dark: '#D7CFBE',
        },
        signal: {
          DEFAULT: '#D9482B',
          dark: '#B3371E',
          soft: '#F3E0D9',
        },
        field: {
          DEFAULT: '#12342E',
          deep: '#0A2420',
          light: '#1C473F',
        },
        sand: '#D7C6A8',
        brass: '#C6A15B',
        // Alias de compatibilidad mientras termina la migración del tema anterior.
        aurora: {
          black: '#F3EFE5',
          charcoal: '#FAF8F2',
          deepBlue: '#0A2420',
          cyan: '#12342E',
          cyanGlow: '#1C473F',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Newsreader Variable"', 'Newsreader', 'Georgia', 'serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.045em',
      },
    },
  },
  plugins: [],
};
