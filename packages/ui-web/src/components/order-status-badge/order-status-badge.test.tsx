import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ORDER_STATUSES } from './order-status.js';
import { OrderStatusBadge } from './order-status-badge.js';

describe('OrderStatusBadge', () => {
  it('maps each state to a fixed label and colour', () => {
    render(
      <>
        <OrderStatusBadge status='delivered' />
        <OrderStatusBadge status='cancelled' />
        <OrderStatusBadge status='payment_pending' />
      </>
    );
    expect(screen.getByText('Delivered')).toHaveClass('bg-success');
    expect(screen.getByText('Cancelled')).toHaveClass('bg-destructive');
    expect(screen.getByText('Payment pending')).toHaveClass('bg-warning');
  });

  it('renders every status and accepts a custom label', () => {
    render(
      <>
        {ORDER_STATUSES.map((s) => (
          <OrderStatusBadge key={s} status={s} />
        ))}
        <OrderStatusBadge status='packed' label='पैक हो गया' />
      </>
    );
    expect(document.querySelectorAll('[data-status]')).toHaveLength(ORDER_STATUSES.length + 1);
    expect(screen.getByText('पैक हो गया')).toHaveAttribute('data-status', 'packed');
  });
});
