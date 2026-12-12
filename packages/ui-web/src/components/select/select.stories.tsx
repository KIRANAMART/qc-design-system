import type { Meta, StoryObj } from '@storybook/react-vite';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './select.js';

const meta = { title: 'Components/Select', component: Select } satisfies Meta<typeof Select>;
export default meta;
type Story = StoryObj<typeof meta>;

const cities = [
  { value: 'blr', label: 'Bengaluru' },
  { value: 'del', label: 'Delhi NCR' },
  { value: 'mum', label: 'Mumbai' },
  { value: 'hyd', label: 'Hyderabad' }
];

const CitySelect = ({ disabled, open }: { disabled?: boolean; open?: boolean }) => (
  <Select items={cities} defaultValue='blr' disabled={disabled} defaultOpen={open}>
    <SelectTrigger className='w-48' aria-label='City'>
      <SelectValue />
    </SelectTrigger>
    <SelectContent>
      {cities.map((c) => (
        <SelectItem key={c.value} value={c.value}>
          {c.label}
        </SelectItem>
      ))}
    </SelectContent>
  </Select>
);

export const Default: Story = { render: () => <CitySelect /> };
export const Open: Story = { render: () => <CitySelect open /> };
export const Disabled: Story = { render: () => <CitySelect disabled /> };
export const Dark: Story = { render: () => <CitySelect />, globals: { theme: 'dark' } };
