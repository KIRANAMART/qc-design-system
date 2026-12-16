import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../button/button.js';
import { PermissionProvider } from './permission-context.js';
import { PermissionGate } from './permission-gate.js';

const meta = {
  title: 'Components/PermissionGate',
  component: PermissionGate,
  args: { permission: 'orders.cancel', children: null }
} satisfies Meta<typeof PermissionGate>;
export default meta;
type Story = StoryObj<typeof meta>;

const Actions = ({ granted }: { granted: string[] }) => (
  <PermissionProvider permissions={granted}>
    <div className='flex flex-col gap-3'>
      <p className='text-sm text-muted-foreground'>Permissions: {granted.join(', ') || 'none'}</p>
      <div className='flex gap-2'>
        <PermissionGate permission='orders.view'>
          <Button variant='outline'>View order</Button>
        </PermissionGate>
        <PermissionGate permission='orders.cancel'>
          <Button variant='destructive'>Cancel order</Button>
        </PermissionGate>
        <PermissionGate
          permission='orders.refund'
          fallback={
            <span className='text-sm text-muted-foreground'>Refund needs orders.refund</span>
          }
        >
          <Button>Refund</Button>
        </PermissionGate>
      </div>
    </div>
  </PermissionProvider>
);

export const SuperAdmin: Story = { render: () => <Actions granted={['*']} /> };
export const StoreManager: Story = { render: () => <Actions granted={['orders.view']} /> };
export const Dark: Story = {
  render: () => <Actions granted={['orders.view']} />,
  globals: { theme: 'dark' }
};
