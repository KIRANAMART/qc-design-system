# @kiranamart/ui-web

## 0.5.0

### Minor Changes

- KAN-52: first shared admin components: PriceTag (+ formatINR, Indian grouping from integer paise), OrderStatusBadge (+ ORDER_STATUSES), PermissionGate (+ PermissionProvider, hasPermission), PageHeader, EmptyState and StatCard, each with stories and tests.

## 0.4.0

### Minor Changes

- Form, Stepper and DataTable (KAN-50, PR B). `useAppForm` (TanStack Form) with TextField, TextareaField, SelectField, CheckboxField and SubmitButton; Field, Textarea, Label, Separator and Table primitives; Stepper UI (StepperNav, StepperPanel, StepperActions) for Stepperize flows; server-side DataTable (search, filters, sort, pagination through one `query` object). New peer dependencies: `@tanstack/react-form`, `@tanstack/react-table`, optional `@stepperize/react`.

## 0.3.0

### Minor Changes

- First web components (KAN-50, PR A): Button (with `loading`), Input, Select, Checkbox, Dialog, Sheet, Drawer (bottom sheet), DropdownMenu, Tabs, Badge (incl. `discount`, `eta`, `success`, `warning`, `info`), Card, Skeleton, Spinner and Toast (Sonner). Built on shadcn/ui + Base UI, styled only with token classes. Import `@kiranamart/ui-web/styles.css` after `@kiranamart/tokens/tailwind.css`.

## 0.2.0

No changes in this release.

## 0.1.0

### Minor Changes

- KAN-48: First release of the design-system packages (empty package set-up, no tokens or components yet).
