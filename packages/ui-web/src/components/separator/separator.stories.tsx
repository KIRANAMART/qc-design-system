import type { Meta, StoryObj } from '@storybook/react-vite';
import { Separator } from './separator.js';

const meta = { title: 'Components/Separator', component: Separator } satisfies Meta<
  typeof Separator
>;
export default meta;
type Story = StoryObj<typeof meta>;

const Example = () => (
  <div className='max-w-xs text-sm'>
    <p className='font-medium'>Bill details</p>
    <p className='text-muted-foreground'>Item total ₹96 · Delivery free</p>
    <Separator className='my-3' />
    <div className='flex h-5 items-center gap-3'>
      <span>Help</span>
      <Separator orientation='vertical' />
      <span>Invoice</span>
    </div>
  </div>
);

export const Default: Story = { render: () => <Example /> };
export const Dark: Story = { render: () => <Example />, globals: { theme: 'dark' } };
