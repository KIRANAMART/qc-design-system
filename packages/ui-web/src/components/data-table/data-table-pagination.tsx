'use client';

import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronsLeftIcon,
  ChevronsRightIcon
} from 'lucide-react';
import { useId } from 'react';

import { Button } from '../button/button.js';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '../select/select.js';
import type { DataTableQuery } from './types.js';

type PaginationProps = {
  query: DataTableQuery;
  onQueryChange: (query: DataTableQuery) => void;
  rowCount: number;
  pageSizeOptions?: number[];
};

const fmt = new Intl.NumberFormat('en-IN');

/** "Showing 11–20 of 1,240", rows per page, and first/previous/next/last buttons. */
export function DataTablePagination({
  query,
  onQueryChange,
  rowCount,
  pageSizeOptions = [10, 20, 50, 100]
}: PaginationProps) {
  const sizeLabelId = useId();
  const pageCount = Math.max(1, Math.ceil(rowCount / query.pageSize));
  const page = Math.min(query.pageIndex, pageCount - 1);
  const from = rowCount === 0 ? 0 : page * query.pageSize + 1;
  const to = Math.min(rowCount, (page + 1) * query.pageSize);
  const go = (pageIndex: number) => onQueryChange({ ...query, pageIndex });
  const sizes = pageSizeOptions.map((n) => ({ value: String(n), label: String(n) }));

  return (
    <div
      data-slot='data-table-pagination'
      className='flex flex-col-reverse items-center justify-between gap-3 text-sm sm:flex-row'
    >
      <p className='text-muted-foreground' aria-live='polite'>
        Showing {fmt.format(from)}–{fmt.format(to)} of {fmt.format(rowCount)}
      </p>
      <div className='flex items-center gap-4'>
        <div className='flex items-center gap-2'>
          <span id={sizeLabelId} className='whitespace-nowrap'>
            Rows per page
          </span>
          <Select
            items={sizes}
            value={String(query.pageSize)}
            onValueChange={(value) =>
              onQueryChange({ ...query, pageSize: Number(value), pageIndex: 0 })
            }
          >
            <SelectTrigger size='sm' aria-labelledby={sizeLabelId} className='w-18'>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {sizes.map((s) => (
                  <SelectItem key={s.value} value={s.value}>
                    {s.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        <span className='whitespace-nowrap'>
          Page {page + 1} of {pageCount}
        </span>
        <div className='flex items-center gap-1'>
          <Button
            variant='outline'
            size='icon-sm'
            aria-label='First page'
            disabled={page === 0}
            onClick={() => go(0)}
          >
            <ChevronsLeftIcon aria-hidden='true' />
          </Button>
          <Button
            variant='outline'
            size='icon-sm'
            aria-label='Previous page'
            disabled={page === 0}
            onClick={() => go(page - 1)}
          >
            <ChevronLeftIcon aria-hidden='true' />
          </Button>
          <Button
            variant='outline'
            size='icon-sm'
            aria-label='Next page'
            disabled={page >= pageCount - 1}
            onClick={() => go(page + 1)}
          >
            <ChevronRightIcon aria-hidden='true' />
          </Button>
          <Button
            variant='outline'
            size='icon-sm'
            aria-label='Last page'
            disabled={page >= pageCount - 1}
            onClick={() => go(pageCount - 1)}
          >
            <ChevronsRightIcon aria-hidden='true' />
          </Button>
        </div>
      </div>
    </div>
  );
}
