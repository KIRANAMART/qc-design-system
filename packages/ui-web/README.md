# @kiranamart/ui-web

React components for KiranaMart web apps, built on shadcn/ui + [Base UI](https://base-ui.com) + Tailwind 4. Part of [qc-design-system](../../README.md); install and release steps are in the root README.

## Use in an app (Next.js)
```css
/* app/globals.css */
@import 'tailwindcss';
@import '@kiranamart/tokens/tailwind.css'; /* colours, fonts, radius as Tailwind classes, light + .dark */
@import '@kiranamart/ui-web/styles.css';   /* animations + lets Tailwind see the component classes */
```
```tsx
import { Button, Badge, toast, Toaster } from '@kiranamart/ui-web';

<Button loading={saving} onClick={save}>Save</Button>
<Badge variant='eta'>10 MINS</Badge>
```
Dark mode: put the `dark` class on `<html>`.

## Components (KAN-50 PR A)
| Component | Notes |
|---|---|
| Button | variants default, secondary, outline, ghost, destructive, link; `loading` shows a spinner and disables the button |
| Input, Select, Checkbox | `aria-invalid` shows the error style |
| Dialog, Sheet, Drawer | Drawer = mobile bottom sheet with swipe to close (Base UI Drawer) |
| DropdownMenu, Tabs | keyboard navigation from Base UI |
| Badge | + quick-commerce variants `discount`, `eta`, `success`, `warning`, `info` |
| Card, Skeleton, Spinner | loading states |
| Toast | Sonner; render `<Toaster />` once, call `toast('...')` |

Coming in PR B: Form (TanStack Form + Zod), Stepper, DataTable.

## Rules
- Style only with token classes (`bg-primary`, `text-muted-foreground`, `bg-overlay/40`). A test fails on hex/rgb colours or Tailwind palette classes like `bg-red-500`.
- Every component has stories (light + dark) and passes the axe accessibility check in `e2e/a11y.spec.ts`.
