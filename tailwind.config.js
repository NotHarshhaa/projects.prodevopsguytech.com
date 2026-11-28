// @ts-check

function withOpacity(variableName) {
  return ({ opacityValue }) => {
    if (opacityValue !== undefined) {
      return `rgba(var(${variableName}), ${opacityValue})`;
    }
    return `rgb(var(${variableName}))`;
  };
}

/** @type {import("tailwindcss/types").Config } */
module.exports = {
  content: [
    './node_modules/pliny/**/*.js',
    './app/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './layouts/**/*.{js,ts,jsx,tsx}',
    './data/**/*.mdx',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      lineHeight: {
        11: '2.75rem',
        12: '3rem',
        13: '3.25rem',
        14: '3.5rem',
      },
      fontFamily: {
        mono: ['var(--font-jetbrains-mono)', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
        serif: ['var(--font-libre-baskerville)', 'ui-serif', 'Georgia', 'Cambria', 'Times New Roman', 'Times', 'serif'],
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
        '3xl': '28px',
        pill: '100px',
        tag: '9999px',
      },
      colors: {
        // Monad Adaptive Palette (Dark Mode Compatible)
        parchment: withOpacity('--color-parchment-rgb'),
        'lake-blue': withOpacity('--color-lake-blue-rgb'),
        'periwinkle-mist': withOpacity('--color-periwinkle-mist-rgb'),
        'sky-blue': withOpacity('--color-sky-blue-rgb'),
        mint: withOpacity('--color-mint-rgb'),
        coral: withOpacity('--color-coral-rgb'),
        gold: withOpacity('--color-gold-rgb'),
        crimson: withOpacity('--color-crimson-rgb'),
        'off-black': withOpacity('--color-off-black-rgb'),
        ink: withOpacity('--color-ink-rgb'),
        graphite: withOpacity('--color-graphite-rgb'),
        smoke: withOpacity('--color-smoke-rgb'),
        ash: withOpacity('--color-ash-rgb'),
        // Semantic system colors (RGB-backed so opacity modifiers work in Tailwind v3)
        background: withOpacity('--background-rgb'),
        foreground: withOpacity('--foreground-rgb'),
        card: {
          DEFAULT: withOpacity('--card-rgb'),
          foreground: withOpacity('--card-foreground-rgb'),
        },
        popover: {
          DEFAULT: withOpacity('--popover-rgb'),
          foreground: withOpacity('--popover-foreground-rgb'),
        },
        primary: {
          DEFAULT: withOpacity('--primary-rgb'),
          foreground: withOpacity('--primary-foreground-rgb'),
          600: '#2b59d1',
        },
        secondary: {
          DEFAULT: withOpacity('--secondary-rgb'),
          foreground: withOpacity('--secondary-foreground-rgb'),
        },
        muted: {
          DEFAULT: withOpacity('--muted-rgb'),
          foreground: withOpacity('--muted-foreground-rgb'),
        },
        accent: {
          DEFAULT: withOpacity('--accent-rgb'),
          foreground: withOpacity('--accent-foreground-rgb'),
        },
        destructive: {
          DEFAULT: withOpacity('--destructive-rgb'),
          foreground: withOpacity('--destructive-foreground-rgb'),
        },
        border: withOpacity('--border-rgb'),
        input: withOpacity('--input-rgb'),
        ring: withOpacity('--ring-rgb'),
      },
      maxWidth: {
        page: '1432px',
      },
      boxShadow: {
        md: 'rgba(0, 0, 0, 0.1) 0px 0px 10px 0px',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
        'collapsible-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-collapsible-content-height)' },
        },
        'collapsible-up': {
          from: { height: 'var(--radix-collapsible-content-height)' },
          to: { height: '0' },
        },
        pulse: {
          '0%, 100%': {
            boxShadow: '0 0 0 0 var(--pulse-color)',
          },
          '50%': {
            boxShadow: '0 0 0 8px var(--pulse-color)',
          },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'collapsible-down': 'collapsible-down 0.2s ease-out',
        'collapsible-up': 'collapsible-up 0.2s ease-out',
      },
      zIndex: {
        60: '60',
        70: '70',
        80: '80',
      },
      letterSpacing: {
        'tight-mono': '-0.025em',
        'tighter-mono': '-0.033em',
      },
      typography: ({ theme }) => ({
        DEFAULT: {
          css: {
            a: {
              color: theme('colors.lake-blue'),
              '&:hover': {
                color: theme('colors.lake-blue'),
              },
              code: { color: theme('colors.lake-blue') },
            },
            'h1,h2': {
              fontWeight: '400',
              letterSpacing: '-0.02em',
              fontFamily: 'var(--font-libre-baskerville)',
            },
            h3: {
              fontWeight: '400',
              fontFamily: 'var(--font-libre-baskerville)',
            },
            code: {
              fontFamily: 'var(--font-jetbrains-mono)',
              color: theme('colors.off-black'),
            },
          },
        },
        invert: {
          css: {
            a: {
              color: theme('colors.lake-blue'),
              '&:hover': {
                color: theme('colors.lake-blue'),
              },
              code: { color: theme('colors.lake-blue') },
            },
            'h1,h2,h3,h4,h5,h6': {
              color: theme('colors.gray.100'),
            },
          },
        },
      }),
    },
  },
  plugins: [
    require('@tailwindcss/forms')({ strategy: 'class' }),
    require('@tailwindcss/typography'),
    ({ addBase, theme }) => {
      addBase({
        'a, button, input, select, textarea': {
          outlineColor: theme('colors.lake-blue'),
          '&:focus-visible': {
            outline: '2px solid',
            outlineOffset: '2px',
            outlineColor: theme('colors.lake-blue'),
          },
        },
      });
    },
    require('tailwindcss-animate'),
  ],
};
