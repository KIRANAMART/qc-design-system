import type { Meta, StoryObj } from '@storybook/react-vite';
import { Checkbox } from '../checkbox/checkbox.js';
import { Label } from './label.js';

const meta = { title: 'Components/Label', component: Label } satisfies Meta<typeof Label>;
export default meta;
type Story = StoryObj<typeof meta>;

const Example = ({ disabled }: { disabled?: boolean }) => (
  <div className='group flex items-center gap-2' data-disabled={disabled}>
    <Checkbox id='terms' disabled={disabled} />
    <Label htmlFor='terms'>I agree to the vendor terms</Label>
  </div>
);

export const Default: Story = { render: () => <Example /> };
export const Disabled: Story = { render: () => <Example disabled /> };
export const Dark: Story = { render: () => <Example />, globals: { theme: 'dark' } };
