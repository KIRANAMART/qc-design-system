import * as React from 'react';

import { Badge } from '../badge/badge.js';
import { ORDER_STATUS_META, type OrderStatus } from './order-status.js';

type OrderStatusBadgeProps = Omit<React.ComponentProps<typeof Badge>, 'variant' | 'children'> & {
  status: OrderStatus;
  /** Override the default English label (e.g. a Hindi translation). */
  label?: string;
};

/** Shows an order state with one fixed colour per state, so every screen reads the same. */
function OrderStatusBadge({ status, label, ...props }: OrderStatusBadgeProps) {
  const meta = ORDER_STATUS_META[status];
  return (
    <Badge data-status={status} variant={meta.variant} {...props}>
      {label ?? meta.label}
    </Badge>
  );
}

export { OrderStatusBadge };
export type { OrderStatusBadgeProps };
