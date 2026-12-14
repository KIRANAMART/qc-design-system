import type { Meta, StoryObj } from '@storybook/react-vite';
import { ORDER_STATUSES } from './order-status.js';
import { OrderStatusBadge } from './order-status-badge.js';

const meta = {
  title: 'Components/OrderStatusBadge',
  component: OrderStatusBadge,
  args: { status: 'out_for_delivery' }
} satisfies Meta<typeof OrderStatusBadge>;
export default meta;
type Story = StoryObj<typeof meta>;

const All = () => (
  <div className='flex flex-wrap items-center gap-2'>
    {ORDER_STATUSES.map((s) => (
      <OrderStatusBadge key={s} status={s} />
    ))}
  </div>
);

export const Default: Story = {};
export const AllStatuses: Story = { render: () => <All /> };
export const Dark: Story = { render: () => <All />, globals: { theme: 'dark' } };
