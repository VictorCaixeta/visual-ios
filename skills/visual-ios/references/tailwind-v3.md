# Tailwind v3

1. Cole `tokens.css` no CSS global (depois de `@tailwind base; @tailwind components; @tailwind utilities;`).
2. Em `tailwind.config.js`:

```js
/** @type {import('tailwindcss').Config} */
const withAlpha = (v) => `rgb(from var(${v}) r g b / <alpha-value>)`;

module.exports = {
  // O tema escuro já vem dos tokens (seguem o aparelho e o data-theme); "dark:" só é necessário para exceções.
  darkMode: ["selector", '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        surface: "var(--surface)",
        "surface-2": "var(--surface-2)",
        ink: "var(--ink)",
        "ink-2": "var(--ink-2)",
        muted: "var(--muted)",
        line: "var(--line)",
        accent: withAlpha("--accent"), // permite bg-accent/10 (sintaxe de cor relativa: Chrome 119+, Safari 16.4+, Firefox 128+)
        "accent-fill": "var(--accent-fill)",
        "accent-ink": "var(--accent-ink)",
        good: "var(--good)",
        "good-bg": "var(--good-bg)",
        warn: "var(--warn)",
        "warn-bg": "var(--warn-bg)",
        bad: "var(--bad)",
        "bad-bg": "var(--bad-bg)",
        fill: "var(--fill)",
        selected: "var(--selected)",
      },
      fontFamily: {
        sans: ["-apple-system", "BlinkMacSystemFont", '"SF Pro Text"', '"Inter Variable"', "Inter", "system-ui", '"Segoe UI"', "sans-serif"],
        rounded: ["ui-rounded", '"SF Pro Rounded"', "-apple-system", "BlinkMacSystemFont", "system-ui", "sans-serif"],
      },
      borderRadius: { card: "22px", sheet: "34px" },
    },
  },
};
```

3. Classes de componente (no CSS global, depois dos tokens):

```css
@layer components {
  .press { transition: transform .15s ease, opacity .15s ease; }
  .press:active { transform: scale(.96); opacity: .85; }
  .glass {
    background: var(--glass); border: 1px solid var(--glass-border); box-shadow: var(--glass-shadow);
    -webkit-backdrop-filter: blur(24px) saturate(180%); backdrop-filter: blur(24px) saturate(180%);
  }
  .btn-primary { @apply press rounded-full bg-accent-fill px-5 py-3 font-semibold text-accent-ink disabled:opacity-40; }
  .btn-tinted { @apply press rounded-full bg-accent/10 px-5 py-3 font-semibold text-accent disabled:opacity-40; }
  .field { @apply w-full rounded-xl bg-fill px-4 py-3 text-ink outline-none placeholder:text-muted focus:ring-2 focus:ring-accent/40; }
}
```

Os componentes de `componentes-tailwind.tsx` funcionam iguais. Onde aparecer `bg-accent/12`, use `bg-accent/10` (a escala padrão do v3 não tem 12).
