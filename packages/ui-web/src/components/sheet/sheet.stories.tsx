import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../button/button.js';
import { Input } from '../input/input.js';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger
} from './sheet.js';

const meta = { title: 'Components/Sheet', component: Sheet } satisfies Meta<typeof Sheet>;
export default meta;
type Story = StoryObj<typeof meta>;

// Side panel, mainly for admin (edit a product without leaving the list).
const EditSheet = ({ open, loading }: { open?: boolean; loading?: boolean }) => (
  <Sheet defaultOpen={open}>
    <SheetTrigger render={<Button variant='outline' />}>Edit product</SheetTrigger>
    <SheetContent>
      <SheetHeader>
        <SheetTitle>Edit product</SheetTitle>
        <SheetDescription>Toned Milk 500 ml</SheetDescription>
      </SheetHeader>
      <label className='grid gap-1.5 px-4 text-sm font-medium'>
        Selling price (₹)
        <Input defaultValue='27' inputMode='numeric' />
      </label>
      <SheetFooter>
        <Button loading={loading}>Save</Button>
        <SheetClose render={<Button variant='outline' />}>Cancel</SheetClose>
      </SheetFooter>
    </SheetContent>
  </Sheet>
);

export const Default: Story = { render: () => <EditSheet /> };
export const Open: Story = { render: () => <EditSheet open /> };
export const Loading: Story = { render: () => <EditSheet open loading /> };
export const Dark: Story = { render: () => <EditSheet open />, globals: { theme: 'dark' } };
