import type { Meta, StoryObj } from '@storybook/react-vite';
import { PriceTag } from './price-tag.js';

const meta = {
  title: 'Components/PriceTag',
  component: PriceTag,
  args: { amount: 12345600 }
} satisfies Meta<typeof PriceTag>;
export default meta;
type Story = StoryObj<typeof meta>;

const All = () => (
  <div className='flex flex-col gap-3'>
    <PriceTag amount={12345600} />
    <PriceTag amount={4500} mrp={5200} size='sm' />
    <PriceTag amount={1234567890} size='lg' />
    <PriceTag amount={12345600} hidePaise />
  </div>
);

export const Default: Story = {};
export const WithMrp: Story = { args: { amount: 4500, mrp: 5200 } };
export const AllSizes: Story = { render: () => <All /> };
export const Dark: Story = { render: () => <All />, globals: { theme: 'dark' } };
