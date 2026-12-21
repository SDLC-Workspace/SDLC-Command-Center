import type { Config } from 'tailwindcss';

/**
 * Tailwind theme bound strictly to exact Figma CSS variables
 * from design-assets/css/tokens.css (Mini-Project-2026).
 */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        page: 'var(--color-page)',
        section: 'var(--color-section)',
        hover: 'var(--color-hover)',
        'neutral-tint': 'var(--color-neutral-tint)',
        ink: 'var(--color-ink)',
        'ink-hover': 'var(--color-ink-hover)',
        secondary: 'var(--color-secondary)',
        border: 'var(--color-border)',
        'border-input': 'var(--color-border-input)',
        disabled: 'var(--color-disabled)',
        'button-secondary': 'var(--color-button-secondary)',
        'button-secondary-hover': 'var(--color-button-secondary-hover)',
        scrim: 'var(--color-scrim)',
        success: 'var(--color-success)',
        'success-text': 'var(--color-success-text)',
        'success-tint': 'var(--color-success-tint)',
        warning: 'var(--color-warning)',
        'warning-text': 'var(--color-warning-text)',
        'warning-tint': 'var(--color-warning-tint)',
        danger: 'var(--color-danger)',
        'danger-hover': 'var(--color-danger-hover)',
        'danger-text': 'var(--color-danger-text)',
        'danger-tint': 'var(--color-danger-tint)',
      },
      fontFamily: {
        display: ['Newsreader', 'Georgia', 'serif'],
        ui: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      spacing: {
        sidebar: 'var(--size-sidebar)',
        topbar: 'var(--size-topbar)',
        control: 'var(--size-control)',
      },
      borderRadius: {
        control: 'var(--radius-control)',
        card: 'var(--radius-card)',
        dialog: 'var(--radius-dialog)',
        chip: 'var(--radius-chip)',
        'ai-label': 'var(--radius-ai-label)',
      },
    },
  },
  plugins: [],
} satisfies Config;
