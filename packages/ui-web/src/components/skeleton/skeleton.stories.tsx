import type { Meta, StoryObj } from '@storybook/react-vite';
import { Skeleton } from './skeleton.js';

const meta = { title: 'Components/Skeleton', component: Skeleton } satisfies Meta<typeof Skeleton>;
export default meta;
type Story = StoryObj<typeof meta>;

const ProductSkeleton = () => (
  <div className='grid w-40 gap-2' role='status' aria-busy='true' aria-label='Loading product'>
    <Skeleton className='h-24 w-full rounded-lg' />
    <Skeleton className='h-4 w-3/4' />
    <Skeleton className='h-3 w-1/2' />
    <Skeleton className='h-8 w-20' />
  </div>
);

export const Loading: Story = { render: () => <ProductSkeleton /> };
export const Dark: Story = { render: () => <ProductSkeleton />, globals: { theme: 'dark' } };
