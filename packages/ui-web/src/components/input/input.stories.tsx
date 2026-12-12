import type { Meta, StoryObj } from '@storybook/react-vite';
import { Input } from './input.js';

const meta = { title: 'Components/Input', component: Input } satisfies Meta<typeof Input>;
export default meta;
type Story = StoryObj<typeof meta>;

const Field = (props: React.ComponentProps<typeof Input>) => (
  <label className='grid max-w-xs gap-1.5 text-sm font-medium'>
    Delivery pincode
    <Input placeholder='e.g. 560034' inputMode='numeric' {...props} />
  </label>
);

export const Default: Story = { render: () => <Field /> };
export const Disabled: Story = { render: () => <Field disabled defaultValue='560034' /> };
export const Invalid: Story = { render: () => <Field aria-invalid defaultValue='12' /> };
export const Dark: Story = { render: () => <Field />, globals: { theme: 'dark' } };
