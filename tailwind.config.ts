import type { Config } from 'tailwindcss';

const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  content: [
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './content/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: token('bg'),
        surface: token('surface'),
        raised: token('raised'),
        line: token('line'),
        fg: token('fg'),
        muted: token('muted'),
        accent: token('accent'),
        tone: token('tone'),
        sun: token('sun'),
        coral: token('coral'),
        mint: token('mint'),
        sky: token('sky'),
        grape: token('grape'),
        ok: token('ok'),
        warn: token('warn'),
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'ui-monospace', 'monospace'],
        hand: ['var(--font-hand)', 'var(--font-geist-sans)', 'sans-serif'],
        script: ['var(--font-script)', 'var(--font-hand)', 'cursive'],
      },
      maxWidth: {
        page: '72rem',
        prose: '44rem',
      },
    },
  },
  plugins: [],
} satisfies Config;
