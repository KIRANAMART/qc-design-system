import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect } from 'react';
import { Button } from '../button/button.js';
import { Toaster, toast } from './toast.js';

const meta = { title: 'Components/Toast', component: Toaster } satisfies Meta<typeof Toaster>;
export default meta;
type Story = StoryObj<typeof meta>;

const Demo = ({ theme, show }: { theme?: 'light' | 'dark'; show?: boolean }) => {
  useEffect(() => {
    if (show) toast.success('Toned Milk added to cart');
  }, [show]);
  return (
    <div className='flex gap-2'>
      <Toaster theme={theme ?? 'light'} />
      <Button onClick={() => toast('Toned Milk added to cart')}>Show toast</Button>
      <Button
        variant='outline'
        onClick={() => toast.success('Order placed! Arriving in 10 minutes')}
      >
        Success
      </Button>
      <Button variant='destructive' onClick={() => toast.error('Payment failed, please retry')}>
        Error
      </Button>
      <Button
        variant='ghost'
        onClick={() =>
          toast.promise(new Promise((r) => setTimeout(r, 1500)), {
            loading: 'Placing order…',
            success: 'Order placed',
            error: 'Could not place order'
          })
        }
      >
        Loading
      </Button>
    </div>
  );
};

export const Default: Story = { render: () => <Demo show /> };
export const Dark: Story = { render: () => <Demo theme='dark' show />, globals: { theme: 'dark' } };
