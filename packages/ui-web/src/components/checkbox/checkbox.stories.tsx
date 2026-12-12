import type { Meta, StoryObj } from '@storybook/react-vite';
import { Checkbox } from './checkbox.js';

const meta = { title: 'Components/Checkbox', component: Checkbox } satisfies Meta<typeof Checkbox>;
export default meta;
type Story = StoryObj<typeof meta>;

const Row = (props: React.ComponentProps<typeof Checkbox>) => (
  <label className='flex items-center gap-2 text-sm'>
    <Checkbox {...props} /> Show veg items only
  </label>
);

export const Default: Story = { render: () => <Row /> };
export const Checked: Story = { render: () => <Row defaultChecked /> };
export const Disabled: Story = { render: () => <Row disabled defaultChecked /> };
export const Dark: Story = { render: () => <Row defaultChecked />, globals: { theme: 'dark' } };
