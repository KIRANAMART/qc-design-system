import * as React from 'react';

import { cn } from '../../lib/cn.js';

type EmptyStateProps = Omit<React.ComponentProps<'div'>, 'title'> & {
  /** A lucide icon element, e.g. <PackageIcon />. */
  icon?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** The next step, e.g. an "Add product" button. */
  action?: React.ReactNode;
};

/** Shown when a list or screen has nothing yet; says why and what to do next. */
function EmptyState({ icon, title, description, action, className, ...props }: EmptyStateProps) {
  return (
    <div
      data-slot='empty-state'
      className={cn(
        'flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-border p-8 text-center',
        className
      )}
      {...props}
    >
      {icon && (
        <div
          aria-hidden='true'
          className='flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground [&>svg]:size-6'
        >
          {icon}
        </div>
      )}
      <div className='flex max-w-sm flex-col gap-1'>
        <h2 className='text-base font-semibold text-foreground'>{title}</h2>
        {description && <p className='text-sm text-muted-foreground'>{description}</p>}
      </div>
      {action && <div className='mt-1'>{action}</div>}
    </div>
  );
}

export { EmptyState };
export type { EmptyStateProps };
