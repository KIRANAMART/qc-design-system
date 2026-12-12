import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../button/button.js';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from './dropdown-menu.js';

const meta = { title: 'Components/DropdownMenu', component: DropdownMenu } satisfies Meta<
  typeof DropdownMenu
>;
export default meta;
type Story = StoryObj<typeof meta>;

const OrderActions = ({ open, disabled }: { open?: boolean; disabled?: boolean }) => (
  <DropdownMenu defaultOpen={open}>
    <DropdownMenuTrigger render={<Button variant='outline' disabled={disabled} />}>
      Order actions
    </DropdownMenuTrigger>
    <DropdownMenuContent>
      <DropdownMenuGroup>
        <DropdownMenuLabel>Order #KM1042</DropdownMenuLabel>
        <DropdownMenuItem>Assign rider</DropdownMenuItem>
        <DropdownMenuItem>Print invoice</DropdownMenuItem>
        <DropdownMenuItem disabled>Refund (after delivery)</DropdownMenuItem>
      </DropdownMenuGroup>
      <DropdownMenuSeparator />
      <DropdownMenuItem variant='destructive'>Cancel order</DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
);

export const Default: Story = { render: () => <OrderActions /> };
export const Open: Story = { render: () => <OrderActions open /> };
export const Disabled: Story = { render: () => <OrderActions disabled /> };
export const Dark: Story = { render: () => <OrderActions open />, globals: { theme: 'dark' } };
