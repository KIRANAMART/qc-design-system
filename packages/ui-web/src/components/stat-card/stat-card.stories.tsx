import type { Meta, StoryObj } from '@storybook/react-vite';
import { ClockIcon, IndianRupeeIcon, ShoppingBagIcon, XCircleIcon } from 'lucide-react';
import { formatINR } from '../price-tag/format-inr.js';
import { StatCard } from './stat-card.js';

const meta = {
  title: 'Components/StatCard',
  component: StatCard,
  args: {
    label: 'Orders today',
    value: '1,284',
    delta: 12.5,
    deltaLabel: 'vs yesterday',
    icon: <ShoppingBagIcon />
  }
} satisfies Meta<typeof StatCard>;
export default meta;
type Story = StoryObj<typeof meta>;

const Grid = () => (
  <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
    <StatCard
      label='Orders today'
      value='1,284'
      delta={12.5}
      deltaLabel='vs yesterday'
      icon={<ShoppingBagIcon />}
    />
    <StatCard
      label='GMV today'
      value={formatINR(123456700)}
      delta={8}
      deltaLabel='vs yesterday'
      icon={<IndianRupeeIcon />}
    />
    <StatCard
      label='Avg delivery time'
      value='11 min'
      delta={-6}
      invertDelta
      deltaLabel='vs last week'
      icon={<ClockIcon />}
    />
    <StatCard
      label='Cancellations'
      value='14'
      delta={4}
      invertDelta
      deltaLabel='vs yesterday'
      icon={<XCircleIcon />}
    />
  </div>
);

export const Default: Story = {};
export const Loading: Story = { args: { loading: true } };
export const Dashboard: Story = { render: () => <Grid /> };
export const Dark: Story = { render: () => <Grid />, globals: { theme: 'dark' } };
