import type { Meta, StoryObj } from '@storybook/react-vite';
import { Input } from '../input/input.js';
import { Textarea } from '../textarea/textarea.js';
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from './field.js';

const meta = { title: 'Components/Field', component: Field } satisfies Meta<typeof Field>;
export default meta;
type Story = StoryObj<typeof meta>;

const Example = ({ disabled, invalid }: { disabled?: boolean; invalid?: boolean }) => (
  <FieldGroup className='max-w-sm'>
    <Field data-invalid={invalid} data-disabled={disabled}>
      <FieldLabel htmlFor='store-name'>Store name</FieldLabel>
      <Input
        id='store-name'
        defaultValue={invalid ? 'K' : 'Koramangala dark store'}
        disabled={disabled}
        aria-invalid={invalid || undefined}
        aria-describedby='store-name-help store-name-error'
      />
      <FieldDescription id='store-name-help'>Shown to riders and store staff.</FieldDescription>
      {invalid && <FieldError id='store-name-error'>Enter at least 3 characters.</FieldError>}
    </Field>
    <Field data-disabled={disabled}>
      <FieldLabel htmlFor='store-address'>Address</FieldLabel>
      <Textarea id='store-address' placeholder='Building, street, area' disabled={disabled} />
    </Field>
  </FieldGroup>
);

export const Default: Story = { render: () => <Example /> };
export const Disabled: Story = { render: () => <Example disabled /> };
export const Invalid: Story = { render: () => <Example invalid /> };
export const Dark: Story = { render: () => <Example invalid />, globals: { theme: 'dark' } };
