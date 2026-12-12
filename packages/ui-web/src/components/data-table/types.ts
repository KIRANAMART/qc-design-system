import type * as React from 'react';

/** One sort at a time (what our list APIs accept): `?sort=price&dir=desc`. */
export type DataTableSort = { id: string; desc: boolean } | null;

/**
 * Everything the backend needs to return one page. The app owns this object (in React state or
 * the URL), sends it to the API and passes the new value back in. The table never filters,
 * sorts or pages rows itself.
 */
export type DataTableQuery = {
  pageIndex: number;
  pageSize: number;
  sort: DataTableSort;
  search: string;
  /** Selected values per filter id, e.g. { status: ['packed', 'delivered'] }. */
  filters: Record<string, string[]>;
};

export type DataTableColumn<TData> = {
  id: string;
  header: string;
  cell: (row: TData) => React.ReactNode;
  /** Shows the sort button; the id is sent to the API as the sort field. */
  sortable?: boolean;
  /** 'end' for numbers and money so digits line up. */
  align?: 'start' | 'end';
  className?: string;
};

export type DataTableFilterOption = { label: string; value: string };
export type DataTableFilter = { id: string; title: string; options: DataTableFilterOption[] };

export const emptyDataTableQuery = (pageSize = 10): DataTableQuery => ({
  pageIndex: 0,
  pageSize,
  sort: null,
  search: '',
  filters: {}
});
