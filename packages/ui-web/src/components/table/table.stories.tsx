import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from './table.js';

const meta = { title: 'Components/Table', component: Table } satisfies Meta<typeof Table>;
export default meta;
type Story = StoryObj<typeof meta>;

const rows = [
  { sku: 'MILK-500', name: 'Toned Milk 500 ml', stock: 42 },
  { sku: 'BAN-1KG', name: 'Fresh Bananas 1 kg', stock: 18 },
  { sku: 'ATTA-5KG', name: 'Whole Wheat Atta 5 kg', stock: 7 }
];

/** Plain table for small static lists. Use DataTable for server data with search and pages. */
const Example = () => (
  <Table className='max-w-lg'>
    <TableCaption>Low stock at Koramangala dark store</TableCaption>
    <TableHeader>
      <TableRow>
        <TableHead>SKU</TableHead>
        <TableHead>Product</TableHead>
        <TableHead className='text-right'>Stock</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      {rows.map((r) => (
        <TableRow key={r.sku}>
          <TableCell className='font-medium'>{r.sku}</TableCell>
          <TableCell>{r.name}</TableCell>
          <TableCell className='text-right tabular-nums'>{r.stock}</TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
);

export const Default: Story = { render: () => <Example /> };
export const Dark: Story = { render: () => <Example />, globals: { theme: 'dark' } };
