import type { Meta, StoryObj } from '@storybook/react-vite';
import { Spinner } from './spinner.js';

const meta = { title: 'Components/Spinner', component: Spinner } satisfies Meta<typeof Spinner>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Loading: Story = {
  render: () => (
    <div className='flex items-center gap-2 text-sm text-muted-foreground'>
      <Spinner /> Finding a rider…
    </div>
  )
};
export const Dark: Story = { ...Loading, globals: { theme: 'dark' } };
