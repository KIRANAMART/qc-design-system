import * as React from 'react';

import { cn } from '../../lib/cn.js';
import { formatINR } from './format-inr.js';

type PriceTagProps = Omit<React.ComponentProps<'span'>, 'children'> & {
  /** Selling price in integer paise (₹1 = 100). */
  amount: number;
  /** Optional MRP in paise; shown struck through when higher than `amount`. */
  mrp?: number;
  /** Show whole rupees only (₹1,23,456) instead of ₹1,23,456.00. */
  hidePaise?: boolean;
  size?: 'sm' | 'default' | 'lg';
};

function PriceTag({
  amount,
  mrp,
  hidePaise,
  size = 'default',
  className,
  ...props
}: PriceTagProps) {
  const showMrp = mrp !== undefined && mrp > amount;
  return (
    <span
      data-slot='price-tag'
      data-size={size}
      className={cn(
        'inline-flex items-baseline gap-1.5 font-semibold text-foreground tabular-nums',
        'data-[size=sm]:text-sm data-[size=default]:text-base data-[size=lg]:text-2xl',
        className
      )}
      {...props}
    >
      <span>{formatINR(amount, { hidePaise })}</span>
      {showMrp && (
        <span className='text-[0.8em] font-normal text-muted-foreground'>
          <span className='sr-only'>MRP </span>
          <s>{formatINR(mrp, { hidePaise })}</s>
        </span>
      )}
    </span>
  );
}

export { PriceTag };
export type { PriceTagProps };
