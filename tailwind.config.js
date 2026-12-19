/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Serif carries the voice (display type, pull quotes); sans carries the
        // interface. This is the deliberately inverted pairing: most sites put
        // headings in sans and body copy in serif, which is harder to read at
        // the 11-14px sizes this layout uses.
        display: ['Lora', 'Georgia', 'serif'],
        sans: ['Cause', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        cause: ['Cause', 'sans-serif'],
        lora: ['Lora', 'serif'],
      },
      // Semantic type scale. Arbitrary text below 12px is banned by
      // scripts/check-design-tokens.mjs — use these steps instead.
      fontSize: {
        eyebrow: ['0.75rem', { lineHeight: '1rem', letterSpacing: '0.14em' }],
        meta: ['0.75rem', { lineHeight: '1.125rem' }],
        'body-sm': ['0.8125rem', { lineHeight: '1.5' }],
        body: ['0.9375rem', { lineHeight: '1.6' }],
        lede: ['1.0625rem', { lineHeight: '1.65' }],
      },
      // Design tokens live in src/index.css as RGB channels; `<alpha-value>`
      // keeps opacity modifiers (`bg-ocean-700/10`) working.
      colors: {
        ocean: {
          900: 'rgb(var(--ocean-900) / <alpha-value>)',
          800: 'rgb(var(--ocean-800) / <alpha-value>)',
          700: 'rgb(var(--ocean-700) / <alpha-value>)',
          600: 'rgb(var(--ocean-600) / <alpha-value>)',
          500: 'rgb(var(--ocean-500) / <alpha-value>)',
        },
        sun: {
          500: 'rgb(var(--sun-500) / <alpha-value>)',
        },
        ember: {
          700: 'rgb(var(--ember-700) / <alpha-value>)',
          600: 'rgb(var(--ember-600) / <alpha-value>)',
        },
        maize: {
          400: 'rgb(var(--maize-400) / <alpha-value>)',
          500: 'rgb(var(--maize-500) / <alpha-value>)',
        },
        leaf: {
          500: 'rgb(var(--leaf-500) / <alpha-value>)',
        },
        sand: {
          50: 'rgb(var(--sand-50) / <alpha-value>)',
          100: 'rgb(var(--sand-100) / <alpha-value>)',
          200: 'rgb(var(--sand-200) / <alpha-value>)',
        },
        shell: 'rgb(var(--shell) / <alpha-value>)',
        stone: {
          400: 'rgb(var(--stone-400) / <alpha-value>)',
          600: 'rgb(var(--stone-600) / <alpha-value>)',
        },
        // Semantic state colours (form success/error, checkout notices).
        // Defined here rather than using Tailwind's green/red/yellow so the
        // palette stays in one place — see scripts/check-design-tokens.mjs.
        success: {
          50: 'rgb(var(--success-50) / <alpha-value>)',
          100: 'rgb(var(--success-100) / <alpha-value>)',
          200: 'rgb(var(--success-200) / <alpha-value>)',
          300: 'rgb(var(--success-300) / <alpha-value>)',
          600: 'rgb(var(--success-600) / <alpha-value>)',
          700: 'rgb(var(--success-700) / <alpha-value>)',
        },
        danger: {
          50: 'rgb(var(--danger-50) / <alpha-value>)',
          100: 'rgb(var(--danger-100) / <alpha-value>)',
          200: 'rgb(var(--danger-200) / <alpha-value>)',
          300: 'rgb(var(--danger-300) / <alpha-value>)',
          500: 'rgb(var(--danger-500) / <alpha-value>)',
          600: 'rgb(var(--danger-600) / <alpha-value>)',
          800: 'rgb(var(--danger-800) / <alpha-value>)',
        },
        warning: {
          50: 'rgb(var(--warning-50) / <alpha-value>)',
          100: 'rgb(var(--warning-100) / <alpha-value>)',
          200: 'rgb(var(--warning-200) / <alpha-value>)',
          600: 'rgb(var(--warning-600) / <alpha-value>)',
          800: 'rgb(var(--warning-800) / <alpha-value>)',
        },
      },
      borderRadius: {
        card: '16px',
        feature: '24px',
      },
      boxShadow: {
        lift: '0 18px 40px -24px rgba(4, 37, 45, 0.35)',
      },
      maxWidth: {
        content: '1200px',
      },
    },
  },
  plugins: [],
}
