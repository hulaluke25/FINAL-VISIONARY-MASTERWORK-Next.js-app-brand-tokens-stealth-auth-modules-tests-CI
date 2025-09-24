import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: {
          space: 'var(--tlgt-bg-space)',
          navy: 'var(--tlgt-bg-navy)',
        },
        primary: {
          DEFAULT: 'var(--tlgt-primary)',
          royal: 'var(--tlgt-royal)',
        },
        accent: 'var(--tlgt-accent)',
        text: {
          DEFAULT: 'var(--tlgt-text)',
          muted: 'var(--tlgt-text-muted)',
        },
        semantic: {
          success: 'var(--tlgt-success)',
          warning: 'var(--tlgt-warning)',
          error: 'var(--tlgt-error)',
          info: 'var(--tlgt-info)',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
      },
      spacing: {
        'sidebar': 'var(--tlgt-sidebar-width)',
        'topbar': 'var(--tlgt-topbar-height)',
      },
      borderRadius: {
        'panel': 'var(--tlgt-panel-radius)',
        'card': 'var(--tlgt-card-radius)',
        'button': 'var(--tlgt-button-radius)',
      },
      boxShadow: {
        'glow': 'var(--tlgt-glow)',
        'focus': 'var(--tlgt-focus)',
      },
    },
  },
  plugins: [],
};

export default config;