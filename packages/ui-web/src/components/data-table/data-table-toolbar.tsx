'use client';

import { ListFilterIcon, SearchIcon, XIcon } from 'lucide-react';
import * as React from 'react';

import { Badge } from '../badge/badge.js';
import { Button } from '../button/button.js';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuTrigger
} from '../dropdown-menu/dropdown-menu.js';
import { Input } from '../input/input.js';
import type { DataTableFilter, DataTableQuery } from './types.js';

type ToolbarProps = {
  query: DataTableQuery;
  onQueryChange: (query: DataTableQuery) => void;
  filters?: DataTableFilter[];
  searchPlaceholder?: string;
  /** Wait this long after typing stops before searching (one API call, not one per key). */
  searchDelayMs?: number;
  children?: React.ReactNode;
};

/** Search box + filter menus + reset. Every change resets to page 1. */
export function DataTableToolbar({
  query,
  onQueryChange,
  filters = [],
  searchPlaceholder = 'Search',
  searchDelayMs = 300,
  children
}: ToolbarProps) {
  const [search, setSearch] = React.useState(query.search);
  const latest = React.useRef({ query, onQueryChange });
  latest.current = { query, onQueryChange };

  React.useEffect(() => setSearch(query.search), [query.search]);
  React.useEffect(() => {
    if (search === latest.current.query.search) return;
    const timer = setTimeout(() => {
      const { query: q, onQueryChange: change } = latest.current;
      change({ ...q, search, pageIndex: 0 });
    }, searchDelayMs);
    return () => clearTimeout(timer);
  }, [search, searchDelayMs]);

  const activeCount = Object.values(query.filters).reduce((n, v) => n + v.length, 0);
  const dirty = activeCount > 0 || query.search !== '';

  const toggle = (filterId: string, value: string, checked: boolean) => {
    const current = query.filters[filterId] ?? [];
    const next = checked ? [...current, value] : current.filter((v) => v !== value);
    onQueryChange({ ...query, filters: { ...query.filters, [filterId]: next }, pageIndex: 0 });
  };

  return (
    <div data-slot='data-table-toolbar' className='flex flex-wrap items-center gap-2'>
      <div className='relative w-full sm:w-64'>
        <SearchIcon
          aria-hidden='true'
          className='pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground'
        />
        <Input
          type='search'
          aria-label={searchPlaceholder}
          placeholder={searchPlaceholder}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className='pl-8'
        />
      </div>
      {filters.map((filter) => {
        const selected = query.filters[filter.id] ?? [];
        return (
          <DropdownMenu key={filter.id}>
            <DropdownMenuTrigger render={<Button variant='outline' />}>
              <ListFilterIcon data-icon='inline-start' aria-hidden='true' />
              {filter.title}
              {selected.length > 0 && (
                <Badge variant='secondary' aria-label={`${selected.length} selected`}>
                  {selected.length}
                </Badge>
              )}
            </DropdownMenuTrigger>
            <DropdownMenuContent align='start' className='w-48'>
              <DropdownMenuGroup>
                <DropdownMenuLabel>{filter.title}</DropdownMenuLabel>
                {filter.options.map((option) => (
                  <DropdownMenuCheckboxItem
                    key={option.value}
                    checked={selected.includes(option.value)}
                    onCheckedChange={(checked) => toggle(filter.id, option.value, checked === true)}
                  >
                    {option.label}
                  </DropdownMenuCheckboxItem>
                ))}
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      })}
      {dirty && (
        <Button
          variant='ghost'
          onClick={() => {
            setSearch('');
            onQueryChange({ ...query, search: '', filters: {}, pageIndex: 0 });
          }}
        >
          Reset
          <XIcon data-icon='inline-end' aria-hidden='true' />
        </Button>
      )}
      {children && <div className='ml-auto flex items-center gap-2'>{children}</div>}
    </div>
  );
}
