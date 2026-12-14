import type { Meta, StoryObj } from '@storybook/react-vite';
import { PlusIcon } from 'lucide-react';
import { Button } from '../button/button.js';
import { PageHeader } from './page-header.js';

const meta = {
  title: 'Components/PageHeader',
  component: PageHeader,
  args: {
    title: 'Products',
    description: 'Manage the catalogue for every dark store.',
    eyebrow: 'Catalogue / Products',
    actions: (
      <>
        <Button variant='outline'>Export</Button>
        <Button>
          <PlusIcon data-icon='inline-start' /> Add product
        </Button>
      </>
    )
  }
} satisfies Meta<typeof PageHeader>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const TitleOnly: Story = {
  args: { title: 'Orders', description: undefined, eyebrow: undefined, actions: undefined }
};
export const Dark: Story = { globals: { theme: 'dark' } };
