import type { Config } from 'tailwindcss'

export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg:       'var(--color-bg)',
        surface:  'var(--color-surface)',
        'surface-alt': 'var(--color-surface-alt)',
        border:   'var(--color-border)',
        'border-muted': 'var(--color-border-muted)',
        primary:  'var(--color-primary)',
        'primary-fg': 'var(--color-primary-fg)',
        'primary-dim': 'var(--color-primary-dim)',
        accent:   'var(--color-accent)',
        text:     'var(--color-text)',
        muted:    'var(--color-text-muted)',
        subtle:   'var(--color-text-subtle)',
        error:    'var(--color-error)',
        success:  'var(--color-success)',
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans:    ['DM Sans', 'Inter', 'sans-serif'],
        mono:    ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        card: 'var(--radius-lg)',
        pill: 'var(--radius-full)',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.19, 1, 0.22, 1)',
        'in-expo':  'cubic-bezier(0.95, 0.05, 0.795, 0.035)',
        'spring':   'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
      screens: {
        sm:  '640px',
        md:  '768px',
        lg:  '1024px',
        xl:  '1280px',
        '2xl': '1536px',
      },
    },
  },
} satisfies Config
