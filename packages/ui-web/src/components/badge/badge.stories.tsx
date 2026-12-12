import type { Meta, StoryObj } from '@storybook/react-vite';
import { ClockIcon } from 'lucide-react';
import { Badge } from './badge.js';

const meta = { title: 'Components/Badge', component: Badge } satisfies Meta<typeof Badge>;
export default meta;
type Story = StoryObj<typeof meta>;

const All = () => (
  <div className='flex flex-wrap items-center gap-2'>
    <Badge>New</Badge>
    <Badge variant='secondary'>Bestseller</Badge>
    <Badge variant='outline'>Draft</Badge>
    <Badge variant='destructive'>Out of stock</Badge>
    <Badge variant='success'>Delivered</Badge>
    <Badge variant='warning'>Pending</Badge>
    <Badge variant='info'>Packed</Badge>
    <Badge variant='discount'>7% OFF</Badge>
    <Badge variant='eta'>
      <ClockIcon data-icon='inline-start' /> 10 MINS
    </Badge>
  </div>
);

export const Default: Story = { render: () => <All /> };
export const Dark: Story = { render: () => <All />, globals: { theme: 'dark' } };
