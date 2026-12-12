import type { Meta, StoryObj } from '@storybook/react-vite';
import { ShoppingCartIcon } from 'lucide-react';
import { Button } from './button.js';

const meta = {
  title: 'Components/Button',
  component: Button,
  args: { children: 'Add to cart' },
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'secondary', 'outline', 'ghost', 'destructive', 'link']
    },
    size: { control: 'select', options: ['xs', 'sm', 'default', 'lg'] }
  }
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

const All = (props: { disabled?: boolean; loading?: boolean }) => (
  <div className='flex flex-wrap items-center gap-3'>
    <Button {...props}>
      <ShoppingCartIcon data-icon='inline-start' /> Add to cart
    </Button>
    <Button variant='secondary' {...props}>
      Proceed to pay
    </Button>
    <Button variant='outline' {...props}>
      View details
    </Button>
    <Button variant='ghost' {...props}>
      Skip
    </Button>
    <Button variant='destructive' {...props}>
      Cancel order
    </Button>
    <Button variant='link' {...props}>
      Help
    </Button>
  </div>
);

export const Default: Story = { render: () => <All /> };
export const Disabled: Story = { render: () => <All disabled /> };
export const Loading: Story = { render: () => <All loading /> };
export const Dark: Story = { render: () => <All />, globals: { theme: 'dark' } };
export const Playground: Story = {};
