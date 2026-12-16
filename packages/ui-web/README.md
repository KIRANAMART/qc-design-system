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

| Field, Label, Textarea, Separator, Table | building blocks (Field = label + control + help + error) |

## Forms (KAN-50 PR B)
Install the peers in the app: `pnpm add @tanstack/react-form zod`.
```tsx
const form = useAppForm({ defaultValues, validators: { onSubmit: schema }, onSubmit: ({ value }) => save(value) });
<form noValidate onSubmit={(e) => { e.preventDefault(); void form.handleSubmit(); }}>
  <form.AppField name='phone' children={(f) => <f.TextField label='Mobile number' type='tel' required />} />
  <form.AppForm><form.SubmitButton>Save</form.SubmitButton></form.AppForm>
</form>
```
Fields: `TextField`, `TextareaField`, `SelectField`, `CheckboxField`. Errors show after the user touches a field or presses submit, and are linked to the input for screen readers.

## Stepper
`pnpm add @stepperize/react`. Stepperize runs the flow (per-step Zod schema, Back/Next); ui-web draws it: `<StepperNav steps={stepper.steps} stateOf={stepper.state} />`, `StepperPanel`, `StepperActions`. See the Stepper story (checkout: Address, Slot, Payment).

## DataTable (server-side)
`pnpm add @tanstack/react-table`. The app owns one `query` object (`pageIndex`, `pageSize`, `sort`, `search`, `filters`), sends it to the API and passes rows + `rowCount` back:
```tsx
const [query, setQuery] = useState(emptyDataTableQuery(20));   // in qc-admin-web: keep it in the URL with nuqs
const { data, isFetching } = useQuery({ queryKey: ['orders', query], queryFn: () => api.orders(query) });
<DataTable aria-label='Orders' columns={columns} data={data?.rows ?? []} rowCount={data?.total ?? 0}
  query={query} onQueryChange={setQuery} getRowId={(o) => o.id} loading={isFetching} filters={filters} />
```
Search waits 300 ms after typing; every search/filter/sort change goes back to page 1.

## Admin components (KAN-52)
| Component | Notes |
|---|---|
| PriceTag, `formatINR(paise)` | money in integer paise, Indian grouping: `formatINR(12345600)` = `₹1,23,456.00`; `mrp` shows a struck-through MRP; `hidePaise` |
| OrderStatusBadge | `status` from `ORDER_STATUSES` (doc 08 states), one fixed colour + label per state; `label` overrides the text (Hindi) |
| PermissionGate | hides children unless the user has the code (`orders.cancel`, `orders.*`, `*`); `permission` string or list, `mode` any/all, `fallback`. Wrap the app once in `<PermissionProvider permissions={user.permissions}>`. UI hiding only; the server check stays |
| PageHeader | one `h1` + `description` + `actions` (+ `eyebrow` for breadcrumbs) |
| EmptyState | `icon`, `title`, `description`, `action` for empty lists |
| StatCard | KPI tile: `label`, `value`, `delta` % (`invertDelta` when a fall is good), `loading` skeleton |

```tsx
<PermissionProvider permissions={user.permissions}>
  <PageHeader title='Orders' actions={<PermissionGate permission='orders.export'><Button>Export</Button></PermissionGate>} />
  <OrderStatusBadge status='out_for_delivery' /> <PriceTag amount={12345600} mrp={15000000} />
</PermissionProvider>
```

## Rules
- Style only with token classes (`bg-primary`, `text-muted-foreground`, `bg-overlay/40`). A test fails on hex/rgb colours or Tailwind palette classes like `bg-red-500`.
- Every component has stories (light + dark) and passes the axe accessibility check in `e2e/a11y.spec.ts`.
