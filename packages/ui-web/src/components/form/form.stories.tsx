import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect } from 'react';
import { z } from 'zod';
import { FieldGroup } from '../field/field.js';
import { useAppForm } from './use-app-form.js';

const meta = { title: 'Components/Form' } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const addressSchema = z.object({
  name: z.string().trim().min(2, 'Enter the receiver name'),
  phone: z.string().regex(/^[6-9]\d{9}$/, 'Enter a 10-digit mobile number'),
  city: z.string({ error: 'Choose a city' }).min(1, 'Choose a city'),
  address: z.string().trim().min(10, 'Add house number, street and area'),
  saveAddress: z.boolean()
});
type Address = z.infer<typeof addressSchema>;

const empty = {
  name: '',
  phone: '',
  city: undefined,
  address: '',
  saveAddress: true
} as unknown as Address;
const filled: Address = {
  name: 'Priya Sharma',
  phone: '9876543210',
  city: 'blr',
  address: 'Flat 302, 5th Cross, Koramangala',
  saveAddress: true
};
const cities = [
  { value: 'blr', label: 'Bengaluru' },
  { value: 'del', label: 'Delhi NCR' },
  { value: 'mum', label: 'Mumbai' }
];

function AddressForm({
  defaultValues = empty,
  disabled,
  submitOnMount,
  slowSubmit
}: {
  defaultValues?: Address;
  disabled?: boolean;
  submitOnMount?: boolean;
  slowSubmit?: boolean;
}) {
  const form = useAppForm({
    defaultValues,
    validators: { onSubmit: addressSchema },
    onSubmit: async () => {
      // Real apps call the API here; the story only waits to show the loading button.
      await new Promise((resolve) => setTimeout(resolve, slowSubmit ? 60_000 : 800));
    }
  });
  useEffect(() => {
    if (submitOnMount) void form.handleSubmit();
  }, [form, submitOnMount]);

  return (
    <form
      noValidate
      className='max-w-md'
      onSubmit={(e) => {
        e.preventDefault();
        void form.handleSubmit();
      }}
    >
      <FieldGroup>
        <form.AppField
          name='name'
          children={(f) => <f.TextField label='Receiver name' required disabled={disabled} />}
        />
        <form.AppField
          name='phone'
          children={(f) => (
            <f.TextField
              label='Mobile number'
              type='tel'
              inputMode='numeric'
              required
              description='The rider calls this number on arrival.'
              disabled={disabled}
            />
          )}
        />
        <form.AppField
          name='city'
          children={(f) => (
            <f.SelectField
              label='City'
              required
              options={cities}
              placeholder='Choose a city'
              disabled={disabled}
            />
          )}
        />
        <form.AppField
          name='address'
          children={(f) => (
            <f.TextareaField
              label='Full address'
              required
              maxLength={200}
              showCount
              disabled={disabled}
            />
          )}
        />
        <form.AppField
          name='saveAddress'
          children={(f) => (
            <f.CheckboxField label='Save this address for next time' disabled={disabled} />
          )}
        />
        <form.AppForm>
          <form.SubmitButton size='lg' disabled={disabled}>
            Save address
          </form.SubmitButton>
        </form.AppForm>
      </FieldGroup>
    </form>
  );
}

export const Default: Story = { render: () => <AddressForm /> };
/** Submit pressed with empty fields: every rule from the Zod schema shows its message. */
export const Invalid: Story = { render: () => <AddressForm submitOnMount /> };
export const Disabled: Story = { render: () => <AddressForm defaultValues={filled} disabled /> };
/** While onSubmit runs, the button shows a spinner and blocks double submits. */
export const Loading: Story = {
  render: () => <AddressForm defaultValues={filled} submitOnMount slowSubmit />
};
export const Dark: Story = {
  render: () => <AddressForm submitOnMount />,
  globals: { theme: 'dark' }
};
