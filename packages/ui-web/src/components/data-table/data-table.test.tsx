import { act, render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { DataTable } from './data-table.js';
import { type DataTableColumn, type DataTableQuery, emptyDataTableQuery } from './types.js';

type Row = { id: string; name: string; total: number };
const columns: DataTableColumn<Row>[] = [
  { id: 'name', header: 'Name', cell: (r) => r.name, sortable: true },
  { id: 'total', header: 'Total', cell: (r) => r.total, align: 'end' }
];
const rows: Row[] = [
  { id: '1', name: 'Priya', total: 120 },
  { id: '2', name: 'Rahul', total: 80 }
];

function setup(props: Partial<React.ComponentProps<typeof DataTable<Row>>> = {}) {
  const onQueryChange = vi.fn<(q: DataTableQuery) => void>();
  const query = { ...emptyDataTableQuery(10), pageIndex: 1 };
  render(
    <DataTable
      aria-label='Orders'
      columns={columns}
      data={rows}
      rowCount={45}
      query={query}
      onQueryChange={onQueryChange}
      getRowId={(r) => r.id}
      filters={[{ id: 'status', title: 'Status', options: [{ value: 'packed', label: 'Packed' }] }]}
      {...props}
    />
  );
  return { onQueryChange, query };
}

afterEach(() => vi.useRealTimers());

describe('DataTable (server-side)', () => {
  it('renders the rows the server sent and the page summary', () => {
    setup();
    expect(screen.getByRole('table', { name: 'Orders' })).toBeInTheDocument();
    expect(screen.getByRole('cell', { name: 'Priya' })).toBeInTheDocument();
    expect(screen.getByText('Showing 11–20 of 45')).toBeInTheDocument();
    expect(screen.getByText('Page 2 of 5')).toBeInTheDocument();
  });

  it('asks for a sort and goes back to page 1', async () => {
    const user = userEvent.setup();
    const { onQueryChange } = setup();
    await user.click(screen.getByRole('button', { name: 'Name' }));
    expect(onQueryChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ sort: { id: 'name', desc: false }, pageIndex: 0 })
    );
    expect(screen.queryByRole('button', { name: 'Total' })).not.toBeInTheDocument();
  });

  it('asks for the next and last page', async () => {
    const user = userEvent.setup();
    const { onQueryChange } = setup();
    await user.click(screen.getByRole('button', { name: 'Next page' }));
    expect(onQueryChange).toHaveBeenLastCalledWith(expect.objectContaining({ pageIndex: 2 }));
    await user.click(screen.getByRole('button', { name: 'Last page' }));
    expect(onQueryChange).toHaveBeenLastCalledWith(expect.objectContaining({ pageIndex: 4 }));
  });

  it('sends one search after typing stops', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    const { onQueryChange } = setup();
    await user.type(screen.getByRole('searchbox', { name: 'Search' }), 'pri');
    expect(onQueryChange).not.toHaveBeenCalled();
    await act(async () => vi.advanceTimersByTime(350));
    expect(onQueryChange).toHaveBeenCalledTimes(1);
    expect(onQueryChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ search: 'pri', pageIndex: 0 })
    );
  });

  it('shows skeleton rows on first load and a message when empty', () => {
    const { container } = render(
      <DataTable
        aria-label='Loading'
        columns={columns}
        data={[]}
        rowCount={0}
        query={emptyDataTableQuery()}
        onQueryChange={() => {}}
        getRowId={(r) => r.id}
        loading
      />
    );
    expect(screen.getByRole('table', { name: 'Loading' })).toHaveAttribute('aria-busy', 'true');
    expect(container.querySelectorAll('[data-slot=skeleton]').length).toBe(10);
  });

  it('shows the empty message', () => {
    setup({ data: [], rowCount: 0, query: emptyDataTableQuery(), emptyMessage: 'No orders yet.' });
    expect(screen.getByText('No orders yet.')).toBeInTheDocument();
  });
});
