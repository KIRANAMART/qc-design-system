# @kiranamart/tokens

One source for colours, typography, spacing, radius and shadows, for web and mobile.

- Change a colour in **`src/primitives.ts` only**. `src/semantic.ts` maps roles (primary, muted, discount, ...) to primitives for light and dark.
- `pnpm build` generates every output from the same values:

| Output | For | Use |
|---|---|---|
| `@kiranamart/tokens/tailwind.css` | Next.js apps (Tailwind 4) | `@import 'tailwindcss'; @import '@kiranamart/tokens/tailwind.css';` then `bg-primary`, `text-muted-foreground`, `rounded-lg` |
| `@kiranamart/tokens/tokens.css` | Any CSS | `var(--primary)`; dark theme = `class="dark"` on `<html>` |
| `nativeTheme` (JS) | React Native / NativeWind | `import { nativeTheme } from '@kiranamart/tokens'` → `nativeTheme.colors.light.primary`, `nativeTheme.spacing(4)` |

Roles follow shadcn/ui names, plus `success`, `warning`, `info`, `price`, `discount`, `delivery-eta`, `veg`, `non-veg`, sidebar and chart colours.
Every `X-foreground` on `X` passes WCAG AA (4.5:1) in both themes; a test checks this on every PR.

Fonts: apps load Plus Jakarta Sans (`@fontsource-variable/plus-jakarta-sans`) and Noto Sans Devanagari themselves; the tokens only name them.
See the Tokens pages in Storybook (`pnpm storybook` at the repo root).
