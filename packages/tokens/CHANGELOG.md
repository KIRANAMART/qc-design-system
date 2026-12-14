# @kiranamart/tokens

## 0.5.0

No changes in this release.

## 0.4.0

### Minor Changes

- Dark theme `destructive` is now red-400 with dark text, so error messages are readable on dark backgrounds (was 3.96:1, now 6.9:1). New primitive `red.400`. Test added: destructive text must pass 4.5:1 on background, card and popover.

## 0.3.0

### Minor Changes

- New colour role `overlay` (backdrop behind dialogs, sheets and drawers; use with opacity, e.g. `bg-overlay/40`).

## 0.2.0

### Minor Changes

- KAN-49: Design tokens for the green theme (Teal #0F7B5F + Saffron #F5A524): primitives, light/dark semantic roles (shadcn names + quick-commerce roles), and three outputs: `tokens.css` (CSS variables), `tailwind.css` (Tailwind 4 theme) and `nativeTheme` (React Native / NativeWind).

## 0.1.0

### Minor Changes

- KAN-48: First release of the design-system packages (empty package set-up, no tokens or components yet).
