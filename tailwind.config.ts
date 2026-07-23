import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: { 900: '#05070C', 800: '#0A0F1A', 700: '#0F1624', 600: '#141C2E' },
        surface: { DEFAULT: '#1A2440', alt: '#222C49' },
        neon: { DEFAULT: '#00E0FF', soft: '#5BE9FF', deep: '#0093B8' },
        violet: { DEFAULT: '#7A5BFF' },
        magenta: { DEFAULT: '#FF3DD0' },
        amber: { DEFAULT: '#FFB020' },
        success: '#1EE0A6',
        danger: '#FF4E6B',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-grotesk)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 40px rgba(0, 224, 255, 0.45)',
        glowSoft: '0 0 24px rgba(0, 224, 255, 0.25)',
        glowViolet: '0 0 40px rgba(122, 91, 255, 0.45)',
        card: '0 18px 50px rgba(0, 0, 0, 0.45)',
      },
      backgroundImage: {
        'grid-fade':
          'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(0,224,255,0.18), transparent 50%)',
        'glow-conic':
          'conic-gradient(from 180deg at 50% 50%, #00E0FF 0deg, #7A5BFF 120deg, #FF3DD0 240deg, #00E0FF 360deg)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        spinSlow: { from: { transform: 'rotate(0deg)' }, to: { transform: 'rotate(360deg)' } },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        float: 'float 5s ease-in-out infinite',
        pulseGlow: 'pulseGlow 2.4s ease-in-out infinite',
        marquee: 'marquee 30s linear infinite',
        spinSlow: 'spinSlow 22s linear infinite',
        shimmer: 'shimmer 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
