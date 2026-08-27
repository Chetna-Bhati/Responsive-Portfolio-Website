/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bgDark: '#0D0221',
        cardDark: '#17102B',
        cardDarkHover: '#1E1533',
        surfaceGlass: 'rgba(23, 16, 43, 0.75)',
        surfaceGlassLight: 'rgba(30, 21, 51, 0.85)',
        accentViolet: '#7C3AED',
        accentMagenta: '#D946EF',
        accentTeal: '#00D9C0',
        textPrimary: '#F5F3FF',
        textSecondary: '#A8A3B8',
        textMuted: '#6E6785',
        whatsappGreen: '#25D366'
      },
      fontFamily: {
        heading: ['Sora', 'Poppins', 'sans-serif'],
        subheading: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(120deg, #7C3AED, #D946EF)',
        'gradient-primary-reverse': 'linear-gradient(120deg, #D946EF, #7C3AED)',
        'gradient-glow': 'radial-gradient(circle at center, rgba(217, 70, 239, 0.15), transparent 70%)',
        'gradient-glass': 'linear-gradient(135deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.02))',
        'gradient-border': 'linear-gradient(120deg, rgba(124, 58, 237, 0.6), rgba(217, 70, 239, 0.6))',
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        'glow-violet': '0 0 25px -5px rgba(124, 58, 237, 0.5)',
        'glow-magenta': '0 0 25px -5px rgba(217, 70, 239, 0.5)',
        'glow-teal': '0 0 20px -5px rgba(0, 217, 192, 0.5)',
        'card-float': '0 20px 40px -15px rgba(13, 2, 33, 0.8)',
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'float-medium': 'float 4.5s ease-in-out infinite reverse',
        'float-fast': 'float 3.5s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'spin-slow': 'spin 12s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.05)' },
        }
      }
    },
  },
  plugins: [],
}
