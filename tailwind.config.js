/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
    './public/index.html',
  ],
  theme: {
    extend: {
      colors: {
        border: 'var(--color-border)',
        input: 'var(--color-input)',
        ring: 'var(--color-ring)',
        background: 'var(--color-background)',
        foreground: 'var(--color-foreground)',
        primary: {
          DEFAULT: 'var(--color-primary)', /* teal-700 / teal-500 dark */
          foreground: 'var(--color-primary-foreground)', /* white / dark background */
        },
        secondary: {
          DEFAULT: 'var(--color-secondary)', /* cyan-600 / cyan-500 dark */
          foreground: 'var(--color-secondary-foreground)', /* white / dark background */
        },
        accent: {
          DEFAULT: 'var(--color-accent)', /* orange-500 / orange-400 dark */
          foreground: 'var(--color-accent-foreground)', /* white / dark background */
        },
        destructive: {
          DEFAULT: 'var(--color-destructive)', /* red-600 / red-500 dark */
          foreground: 'var(--color-destructive-foreground)', /* white */
        },
        success: {
          DEFAULT: 'var(--color-success)', /* emerald-600 / emerald-500 dark */
          foreground: 'var(--color-success-foreground)', /* white / dark background */
        },
        warning: {
          DEFAULT: 'var(--color-warning)', /* amber-600 / amber-500 dark */
          foreground: 'var(--color-warning-foreground)', /* white / dark background */
        },
        error: {
          DEFAULT: 'var(--color-error)', /* red-600 / red-500 dark */
          foreground: 'var(--color-error-foreground)', /* white */
        },
        muted: {
          DEFAULT: 'var(--color-muted)', /* slate-100 / elevated dark */
          foreground: 'var(--color-muted-foreground)', /* gray-500 / gray-400 dark */
        },
        card: {
          DEFAULT: 'var(--color-card)', /* slate-50 / elevated dark */
          foreground: 'var(--color-card-foreground)', /* gray-700 / gray-200 dark */
        },
        popover: {
          DEFAULT: 'var(--color-popover)', /* white / elevated dark */
          foreground: 'var(--color-popover-foreground)', /* gray-800 / gray-200 dark */
        },
      },
      borderRadius: {
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        xl: 'var(--radius-xl)',
      },
      boxShadow: {
        sm: 'var(--shadow-sm)',
        md: 'var(--shadow-md)',
        lg: 'var(--shadow-lg)',
      },
      fontFamily: {
        heading: ['Outfit', 'sans-serif'],
        body: ['Source Sans 3', 'sans-serif'],
        caption: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      spacing: {
        '18': '4.5rem',
        '72': '18rem',
        '96': '24rem',
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
      transitionDuration: {
        '250': '250ms',
      },
      keyframes: {
        'pulse-subtle': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        },
        'bounce-gentle': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-4px)' },
        },
      },
      animation: {
        'pulse-subtle': 'pulse-subtle 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-gentle': 'bounce-gentle 0.5s ease-in-out',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('tailwindcss-animate'),
  ],
}