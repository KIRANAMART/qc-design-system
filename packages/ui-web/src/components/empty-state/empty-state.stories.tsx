import type { Meta, StoryObj } from '@storybook/react-vite';
import { PackageIcon, PlusIcon } from 'lucide-react';
import { Button } from '../button/button.js';
import { EmptyState } from './empty-state.js';

const meta = {
  title: 'Components/EmptyState',
  component: EmptyState,
  args: {
    icon: <PackageIcon />,
    title: 'No products yet',
    description: 'Add your first product so stores can start selling it.',
    action: (
      <Button>
        <PlusIcon data-icon='inline-start' /> Add product
      </Button>
    )
  }
} satisfies Meta<typeof EmptyState>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const NoResults: Story = {
  args: {
    title: 'No results',
    description: 'Try a different search or clear the filters.',
    action: <Button variant='outline'>Clear filters</Button>
  }
};
export const Dark: Story = { globals: { theme: 'dark' } };
