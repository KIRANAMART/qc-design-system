import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../button/button.js';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from './dialog.js';

const meta = { title: 'Components/Dialog', component: Dialog } satisfies Meta<typeof Dialog>;
export default meta;
type Story = StoryObj<typeof meta>;

const CancelDialog = ({ open, loading }: { open?: boolean; loading?: boolean }) => (
  <Dialog defaultOpen={open}>
    <DialogTrigger render={<Button variant='destructive' />}>Cancel order</DialogTrigger>
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Cancel this order?</DialogTitle>
        <DialogDescription>₹96 will be refunded to your KiranaMart wallet.</DialogDescription>
      </DialogHeader>
      <DialogFooter>
        <DialogClose render={<Button variant='outline' />}>Keep order</DialogClose>
        <Button variant='destructive' loading={loading}>
          Yes, cancel
        </Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
);

export const Default: Story = { render: () => <CancelDialog /> };
export const Open: Story = { render: () => <CancelDialog open /> };
export const Loading: Story = { render: () => <CancelDialog open loading /> };
export const Dark: Story = { render: () => <CancelDialog open />, globals: { theme: 'dark' } };
