import type { VariantProps } from 'class-variance-authority';
import type { badgeVariants } from '../badge/badge.js';

/** Order states from the order state machine (doc 08), as the backend sends them. */
export const ORDER_STATUSES = [
  'payment_pending',
  'placed',
  'confirmed',
  'picking',
  'packed',
  'out_for_delivery',
  'delivered',
  'cancelled',
  'payment_failed',
  'refunded'
] as const;

export type OrderStatus = (typeof ORDER_STATUSES)[number];

type BadgeVariant = NonNullable<VariantProps<typeof badgeVariants>['variant']>;

/** Label and colour per status: in progress = info, waiting = warning, done = success, stopped = destructive. */
export const ORDER_STATUS_META: Record<OrderStatus, { label: string; variant: BadgeVariant }> = {
  payment_pending: { label: 'Payment pending', variant: 'warning' },
  placed: { label: 'Placed', variant: 'info' },
  confirmed: { label: 'Confirmed', variant: 'info' },
  picking: { label: 'Picking', variant: 'info' },
  packed: { label: 'Packed', variant: 'info' },
  out_for_delivery: { label: 'Out for delivery', variant: 'default' },
  delivered: { label: 'Delivered', variant: 'success' },
  cancelled: { label: 'Cancelled', variant: 'destructive' },
  payment_failed: { label: 'Payment failed', variant: 'destructive' },
  refunded: { label: 'Refunded', variant: 'outline' }
};
