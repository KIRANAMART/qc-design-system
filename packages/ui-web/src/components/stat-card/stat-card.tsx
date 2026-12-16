import { ArrowDownRightIcon, ArrowUpRightIcon } from 'lucide-react';
import * as React from 'react';

import { cn } from '../../lib/cn.js';
import { Card, CardContent, CardDescription, CardHeader } from '../card/card.js';
import { Skeleton } from '../skeleton/skeleton.js';

type StatCardProps = Omit<React.ComponentProps<typeof Card>, 'children'> & {
  label: React.ReactNode;
  /** Already formatted value (use formatINR / PriceTag for money). */
  value: React.ReactNode;
  /** Change vs the previous period in percent, e.g. 12.5 or -3. */
  delta?: number;
  /** Text after the delta, e.g. "vs yesterday". */
  deltaLabel?: React.ReactNode;
  /** Set true when a fall is good (e.g. cancellations, delivery time). */
  invertDelta?: boolean;
  icon?: React.ReactNode;
  loading?: boolean;
};

/** One KPI tile for dashboards: label, big value and change vs the previous period. */
function StatCard({
  label,
  value,
  delta,
  deltaLabel,
  invertDelta = false,
  icon,
  loading = false,
  className,
  ...props
}: StatCardProps) {
  const up = delta !== undefined && delta >= 0;
  const good = invertDelta ? !up : up;
  const DeltaIcon = up ? ArrowUpRightIcon : ArrowDownRightIcon;
  return (
    <Card data-slot='stat-card' aria-busy={loading || undefined} className={className} {...props}>
      <CardHeader className='grid-cols-[1fr_auto]'>
        <CardDescription>{label}</CardDescription>
        {icon && (
          <span aria-hidden='true' className='text-muted-foreground [&>svg]:size-4'>
            {icon}
          </span>
        )}
      </CardHeader>
      <CardContent className='flex flex-col gap-1'>
        {loading ? (
          <>
            <Skeleton className='h-8 w-28' />
            <Skeleton className='h-4 w-20' />
          </>
        ) : (
          <>
            <div className='text-2xl font-bold text-foreground tabular-nums'>{value}</div>
            {delta !== undefined && (
              <p className='flex items-center gap-1 text-xs text-muted-foreground'>
                <span
                  data-trend={good ? 'good' : 'bad'}
                  className={cn(
                    'inline-flex items-center gap-0.5 rounded-sm px-1 font-medium',
                    good
                      ? 'bg-success text-success-foreground'
                      : 'bg-destructive text-destructive-foreground'
                  )}
                >
                  <DeltaIcon aria-hidden='true' className='size-3' />
                  <span className='sr-only'>{up ? 'Up' : 'Down'} </span>
                  {Math.abs(delta).toLocaleString('en-IN', { maximumFractionDigits: 1 })}%
                </span>
                {deltaLabel}
              </p>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}

export { StatCard };
export type { StatCardProps };
