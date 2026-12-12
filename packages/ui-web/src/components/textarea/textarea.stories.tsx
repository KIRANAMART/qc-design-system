import type { Meta, StoryObj } from '@storybook/react-vite';
import { Textarea } from './textarea.js';

const meta = { title: 'Components/Textarea', component: Textarea } satisfies Meta<typeof Textarea>;
export default meta;
type Story = StoryObj<typeof meta>;

const Example = (props: React.ComponentProps<typeof Textarea>) => (
  <label className='grid max-w-sm gap-1.5 text-sm font-medium'>
    Delivery instructions
    <Textarea placeholder='e.g. Ring the bell twice, leave at the door' {...props} />
  </label>
);

export const Default: Story = { render: () => <Example /> };
export const Disabled: Story = {
  render: () => <Example disabled defaultValue='Call on arrival' />
};
export const Invalid: Story = { render: () => <Example aria-invalid defaultValue='x' /> };
export const Dark: Story = { render: () => <Example />, globals: { theme: 'dark' } };
