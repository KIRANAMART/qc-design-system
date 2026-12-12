'use client';

import {
  type ColumnDef,
  functionalUpdate,
  type PaginationState,
  type RowData,
  rowPaginationFeature,
  rowSortingFeature,
  type SortingState,
  tableFeatures,
  type Updater,
  useTable
} from '@tanstack/react-table';
import { ArrowDownIcon, ArrowUpDownIcon, ArrowUpIcon } from 'lucide-react';
import * as React from 'react';

import { cn } from '../../lib/cn.js';
import { Button } from '../button/button.js';
import { Skeleton } from '../skeleton/skeleton.js';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../table/table.js';
import { DataTablePagination } from './data-table-pagination.js';
import { DataTableToolbar } from './data-table-toolbar.js';
import type { DataTableColumn, DataTableFilter, DataTableQuery } from './types.js';

// Module scope: TanStack Table v9 needs a stable features object.
const features = tableFeatures({ rowSortingFeature, rowPaginationFeature });

export type DataTableProps<TData extends RowData> = {
  /** Read by screen readers as the table name, e.g. "Orders". */
  'aria-label': string;
  columns: DataTableColumn<TData>[];
  /** Only the rows of the current page, as the API returned them. */
  data: TData[];
  /** Total rows on the server for this search/filter (for "of 1,240" and page count). */
  rowCount: number;
  query: DataTableQuery;
  onQueryChange: (query: DataTableQuery) => void;
  getRowId: (row: TData) => string;
  /** True while a page is loading: skeleton rows the first time, dimmed rows after that. */
  loading?: boolean;
  filters?: DataTableFilter[];
  searchPlaceholder?: string;
  emptyMessage?: React.ReactNode;
  pageSizeOptions?: number[];
  /** Extra buttons on the right of the toolbar (Export, Add product, ...). */
  toolbarActions?: React.ReactNode;
  className?: string;
};

/**
 * Server-side data table: search, filters, sort and pagination all go to the backend through
 * `query` / `onQueryChange`. Keep `query` in the URL (nuqs in Next.js) so a list can be shared
 * and survives refresh; fetch with TanStack Query using `query` as part of the key.
 */
export function DataTable<TData extends RowData>({
  'aria-label': ariaLabel,
  columns,
  data,
  rowCount,
  query,
  onQueryChange,
  getRowId,
  loading = false,
  filters,
  searchPlaceholder,
  emptyMessage = 'No results.',
  pageSizeOptions,
  toolbarActions,
  className
}: DataTableProps<TData>) {
  const tableColumns = React.useMemo<ColumnDef<typeof features, TData>[]>(
    () =>
      columns.map((col) => ({
        id: col.id,
        header: col.header,
        accessorFn: (row: TData) => row,
        cell: ({ row }) => col.cell(row.original),
        enableSorting: !!col.sortable,
        sortDescFirst: false
      })),
    [columns]
  );

  const sorting: SortingState = query.sort ? [query.sort] : [];
  const pagination: PaginationState = { pageIndex: query.pageIndex, pageSize: query.pageSize };

  const table = useTable({
    features,
    columns: tableColumns,
    data,
    getRowId: (row) => getRowId(row),
    state: { sorting, pagination },
    onSortingChange: (updater: Updater<SortingState>) => {
      const next = functionalUpdate(updater, sorting);
      onQueryChange({ ...query, sort: next[0] ?? null, pageIndex: 0 });
    },
    onPaginationChange: (updater: Updater<PaginationState>) => {
      const next = functionalUpdate(updater, pagination);
      onQueryChange({ ...query, ...next });
    },
    manualSorting: true,
    manualPagination: true,
    enableMultiSort: false,
    rowCount
  });

  const firstLoad = loading && data.length === 0;
  const skeletonRows = Math.min(query.pageSize, 5);

  return (
    <div data-slot='data-table' className={cn('flex flex-col gap-4', className)}>
      <DataTableToolbar
        query={query}
        onQueryChange={onQueryChange}
        filters={filters}
        searchPlaceholder={searchPlaceholder}
      >
        {toolbarActions}
      </DataTableToolbar>
      <div className='overflow-hidden rounded-lg border'>
        <Table aria-label={ariaLabel} aria-busy={loading || undefined}>
          <TableHeader className='bg-muted'>
            {table.getHeaderGroups().map((group) => (
              <TableRow key={group.id}>
                {group.headers.map((header) => {
                  const meta = columns.find((c) => c.id === header.column.id);
                  const sorted = header.column.getIsSorted();
                  return (
                    <TableHead
                      key={header.id}
                      aria-sort={
                        sorted === 'asc'
                          ? 'ascending'
                          : sorted === 'desc'
                            ? 'descending'
                            : undefined
                      }
                      className={cn(meta?.align === 'end' && 'text-right', meta?.className)}
                    >
                      {header.column.getCanSort() ? (
                        <Button
                          variant='ghost'
                          size='sm'
                          className={cn('-mx-2', meta?.align === 'end' && 'ml-auto flex')}
                          onClick={header.column.getToggleSortingHandler()}
                        >
                          {meta?.header}
                          {sorted === 'asc' ? (
                            <ArrowUpIcon data-icon='inline-end' aria-hidden='true' />
                          ) : sorted === 'desc' ? (
                            <ArrowDownIcon data-icon='inline-end' aria-hidden='true' />
                          ) : (
                            <ArrowUpDownIcon
                              data-icon='inline-end'
                              aria-hidden='true'
                              className='text-muted-foreground'
                            />
                          )}
                        </Button>
                      ) : (
                        meta?.header
                      )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody className={cn(loading && !firstLoad && 'opacity-60 transition-opacity')}>
            {firstLoad ? (
              Array.from({ length: skeletonRows }, (_, i) => (
                <TableRow key={`skeleton-${i}`}>
                  {columns.map((col) => (
                    <TableCell key={col.id}>
                      <Skeleton className='h-4 w-full max-w-32' />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : table.getRowModel().rows.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className='h-24 text-center text-muted-foreground'
                >
                  {emptyMessage}
                </TableCell>
              </TableRow>
            ) : (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id}>
                  {row.getAllCells().map((cell) => {
                    const meta = columns.find((c) => c.id === cell.column.id);
                    return (
                      <TableCell
                        key={cell.id}
                        className={cn(
                          meta?.align === 'end' && 'text-right tabular-nums',
                          meta?.className
                        )}
                      >
                        <table.FlexRender cell={cell} />
                      </TableCell>
                    );
                  })}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
      <DataTablePagination
        query={query}
        onQueryChange={onQueryChange}
        rowCount={rowCount}
        pageSizeOptions={pageSizeOptions}
      />
    </div>
  );
}
