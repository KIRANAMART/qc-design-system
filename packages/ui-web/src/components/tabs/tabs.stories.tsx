import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './tabs.js';

const meta = { title: 'Components/Tabs', component: Tabs } satisfies Meta<typeof Tabs>;
export default meta;
type Story = StoryObj<typeof meta>;

const OrderTabs = ({ disabledPast }: { disabledPast?: boolean }) => (
  <Tabs defaultValue='active' className='w-96'>
    <TabsList>
      <TabsTrigger value='active'>Active</TabsTrigger>
      <TabsTrigger value='past' disabled={disabledPast}>
        Past
      </TabsTrigger>
      <TabsTrigger value='cancelled'>Cancelled</TabsTrigger>
    </TabsList>
    <TabsContent value='active' className='text-sm'>
      3 orders on the way
    </TabsContent>
    <TabsContent value='past' className='text-sm'>
      12 delivered orders
    </TabsContent>
    <TabsContent value='cancelled' className='text-sm'>
      No cancelled orders
    </TabsContent>
  </Tabs>
);

export const Default: Story = { render: () => <OrderTabs /> };
export const Disabled: Story = { render: () => <OrderTabs disabledPast /> };
export const Dark: Story = { render: () => <OrderTabs />, globals: { theme: 'dark' } };
