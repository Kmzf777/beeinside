/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#0A0A0A',
        surface: '#141414',
        primary: '#FFD700',
        accent: '#FFF4B8',
        textPrimary: '#FFFFFF',
        textSecondary: '#A0A0A0',
        lines: '#333333',
      },
      fontFamily: {
        display: ['var(--font-orbitron)'],
        sans: ['var(--font-poppins)', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      boxShadow: {
        yellow: '0 8px 24px rgba(255, 215, 0, 0.12)',
        subtle: '0 10px 30px rgba(0,0,0,0.25)',
        insetLine: 'inset 0 0 0 1px #333333',
      },
      backdropBlur: {
        xs: '2px',
      },
      borderRadius: {
        xl: '14px',
        lg: '12px',
        md: '10px',
        sm: '8px',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'bee-gradient': 'linear-gradient(135deg, rgba(255, 215, 0, 0.10) 0%, rgba(255, 215, 0, 0.05) 100%)',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(255, 215, 0, 0.25)' },
          '50%': { boxShadow: '0 0 0 8px rgba(255, 215, 0, 0.0)' },
        },
      },
      animation: {
        fadeInUp: 'fadeInUp 600ms ease-out both',
        shimmer: 'shimmer 1.8s linear infinite',
        pulseGlow: 'pulseGlow 2.4s ease-out infinite',
      },
      spacing: {
        section: '120px',
      },
      maxWidth: {
        container: '1200px',
      },
      transitionTimingFunction: {
        'out-quart': 'cubic-bezier(0.25, 1, 0.5, 1)',
      },
      transitionDuration: {
        250: '250ms',
      },
    },
  },
  plugins: [],
}
