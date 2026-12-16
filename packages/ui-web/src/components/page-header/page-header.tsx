import * as React from 'react';

import { cn } from '../../lib/cn.js';

type PageHeaderProps = Omit<React.ComponentProps<'header'>, 'title'> & {
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Buttons on the right (e.g. "Add product"); they wrap under the title on small screens. */
  actions?: React.ReactNode;
  /** Optional slot above the title (breadcrumbs, back link). */
  eyebrow?: React.ReactNode;
};

/** Top of every admin page: one h1, a short description and the page actions. */
function PageHeader({
  title,
  description,
  actions,
  eyebrow,
  className,
  ...props
}: PageHeaderProps) {
  return (
    <header
      data-slot='page-header'
      className={cn(
        'flex flex-col gap-4 border-b border-border pb-4 sm:flex-row sm:items-end sm:justify-between',
        className
      )}
      {...props}
    >
      <div className='flex min-w-0 flex-col gap-1'>
        {eyebrow && <div className='text-sm text-muted-foreground'>{eyebrow}</div>}
        <h1 className='truncate text-2xl font-bold tracking-tight text-foreground'>{title}</h1>
        {description && <p className='text-sm text-muted-foreground'>{description}</p>}
      </div>
      {actions && (
        <div data-slot='page-header-actions' className='flex shrink-0 flex-wrap items-center gap-2'>
          {actions}
        </div>
      )}
    </header>
  );
}

export { PageHeader };
export type { PageHeaderProps };
