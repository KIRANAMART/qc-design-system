import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useState } from 'react';
import { Badge } from '../badge/badge.js';
import { Button } from '../button/button.js';
import { DataTable } from './data-table.js';
import {
  type DataTableColumn,
  type DataTableFilter,
  type DataTableQuery,
  emptyDataTableQuery
} from './types.js';

const meta = { title: 'Components/DataTable' } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

type Order = {
  id: string;
  customer: string;
  store: string;
  status: 'placed' | 'packed' | 'out' | 'delivered' | 'cancelled';
  totalPaise: number;
  minutes: number;
};

const statusLabel: Record<Order['status'], string> = {
  placed: 'Placed',
  packed: 'Packed',
  out: 'Out for delivery',
  delivered: 'Delivered',
  cancelled: 'Cancelled'
};
const statusVariant = {
  placed: 'info',
  packed: 'warning',
  out: 'secondary',
  delivered: 'success',
  cancelled: 'destructive'
} as const;

const names = [
  'Priya Sharma',
  'Rahul Verma',
  'Aisha Khan',
  'Vikram Rao',
  'Neha Gupta',
  'Arjun Mehta'
];
const stores = ['Koramangala', 'Indiranagar', 'HSR Layout', 'Whitefield'];
const statuses = Object.keys(statusLabel) as Order['status'][];
const allOrders: Order[] = Array.from({ length: 137 }, (_, i) => ({
  id: `KM-${(10450 + i).toString()}`,
  customer: names[i % names.length] ?? '',
  store: stores[(i * 7) % stores.length] ?? '',
  status: statuses[(i * 3) % statuses.length] ?? 'placed',
  totalPaise: 4900 + ((i * 3719) % 150000),
  minutes: 6 + ((i * 5) % 20)
}));

/** Stand-in for GET /admin/v1/orders: filter, sort and page on the "server", after a delay. */
function fakeServer(q: DataTableQuery): Promise<{ rows: Order[]; rowCount: number }> {
  let rows = allOrders.filter(
    (o) =>
      (!q.search || `${o.id} ${o.customer}`.toLowerCase().includes(q.search.toLowerCase())) &&
      (!q.filters.status?.length || q.filters.status.includes(o.status)) &&
      (!q.filters.store?.length || q.filters.store.includes(o.store))
  );
  if (q.sort) {
    const { id, desc } = q.sort;
    const key = id as keyof Order;
    rows = [...rows].sort(
      (a, b) => (a[key] > b[key] ? 1 : a[key] < b[key] ? -1 : 0) * (desc ? -1 : 1)
    );
  }
  const start = q.pageIndex * q.pageSize;
  return new Promise((resolve) =>
    setTimeout(
      () => resolve({ rows: rows.slice(start, start + q.pageSize), rowCount: rows.length }),
      400
    )
  );
}

const rupees = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' });
const columns: DataTableColumn<Order>[] = [
  {
    id: 'id',
    header: 'Order',
    cell: (o) => <span className='font-medium'>{o.id}</span>,
    sortable: true
  },
  { id: 'customer', header: 'Customer', cell: (o) => o.customer, sortable: true },
  { id: 'store', header: 'Dark store', cell: (o) => o.store },
  {
    id: 'status',
    header: 'Status',
    cell: (o) => <Badge variant={statusVariant[o.status]}>{statusLabel[o.status]}</Badge>
  },
  { id: 'minutes', header: 'Delivery (min)', cell: (o) => o.minutes, sortable: true, align: 'end' },
  {
    id: 'totalPaise',
    header: 'Total',
    cell: (o) => rupees.format(o.totalPaise / 100),
    sortable: true,
    align: 'end'
  }
];
const filters: DataTableFilter[] = [
  {
    id: 'status',
    title: 'Status',
    options: statuses.map((s) => ({ value: s, label: statusLabel[s] }))
  },
  { id: 'store', title: 'Dark store', options: stores.map((s) => ({ value: s, label: s })) }
];

function OrdersTable({ mode = 'live' }: { mode?: 'live' | 'loading' | 'empty' }) {
  const [query, setQuery] = useState<DataTableQuery>(emptyDataTableQuery(10));
  const [result, setResult] = useState<{ rows: Order[]; rowCount: number }>({
    rows: [],
    rowCount: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (mode !== 'live') {
      setLoading(mode === 'loading');
      return;
    }
    let active = true;
    setLoading(true);
    void fakeServer(query).then((r) => {
      if (!active) return;
      setResult(r);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [query, mode]);

  return (
    <DataTable
      aria-label='Orders'
      columns={columns}
      data={result.rows}
      rowCount={result.rowCount}
      query={query}
      onQueryChange={setQuery}
      getRowId={(o) => o.id}
      loading={loading}
      filters={filters}
      searchPlaceholder='Search order or customer'
      emptyMessage='No orders match these filters.'
      toolbarActions={<Button variant='outline'>Export CSV</Button>}
    />
  );
}

/** Search, filter, sort and page: each change sends a new query to the fake server. */
export const Default: Story = { render: () => <OrdersTable /> };
/** First load: skeleton rows until the API answers. */
export const Loading: Story = { render: () => <OrdersTable mode='loading' /> };
export const Empty: Story = { render: () => <OrdersTable mode='empty' /> };
export const Dark: Story = { render: () => <OrdersTable />, globals: { theme: 'dark' } };
