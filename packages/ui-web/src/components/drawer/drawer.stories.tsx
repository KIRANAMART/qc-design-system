import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../button/button.js';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger
} from './drawer.js';

const meta = { title: 'Components/Drawer (bottom sheet)', component: Drawer } satisfies Meta<
  typeof Drawer
>;
export default meta;
type Story = StoryObj<typeof meta>;

// Bottom sheet for the customer app (cart, filters). Swipe down to close.
const CartDrawer = ({ open, loading }: { open?: boolean; loading?: boolean }) => (
  <Drawer defaultOpen={open} showSwipeHandle>
    <DrawerTrigger render={<Button />}>View cart</DrawerTrigger>
    <DrawerContent>
      <DrawerHeader>
        <DrawerTitle>Your cart</DrawerTitle>
        <DrawerDescription>2 items · delivery in 10 minutes</DrawerDescription>
      </DrawerHeader>
      <ul className='grid gap-2 px-4 pb-4 text-sm'>
        <li className='flex justify-between'>
          <span>Toned Milk 500 ml × 2</span>
          <b>₹54</b>
        </li>
        <li className='flex justify-between'>
          <span>Fresh Bananas × 1</span>
          <b>₹42</b>
        </li>
      </ul>
      <DrawerFooter>
        <Button variant='secondary' size='lg' loading={loading}>
          Proceed to pay ₹96
        </Button>
        <DrawerClose render={<Button variant='ghost' />}>Continue shopping</DrawerClose>
      </DrawerFooter>
    </DrawerContent>
  </Drawer>
);

export const Default: Story = { render: () => <CartDrawer /> };
export const Open: Story = { render: () => <CartDrawer open /> };
export const Loading: Story = { render: () => <CartDrawer open loading /> };
export const Dark: Story = { render: () => <CartDrawer open />, globals: { theme: 'dark' } };
