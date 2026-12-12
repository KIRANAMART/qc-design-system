import { act, render, screen, waitFor } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { z } from 'zod';
import { useAppForm } from './use-app-form.js';

const schema = z.object({
  phone: z.string().regex(/^[6-9]\d{9}$/, 'Enter a 10-digit mobile number'),
  note: z.string().max(20, 'Too long'),
  agree: z.boolean().refine((v) => v, 'Please accept the terms')
});

function PhoneForm({
  onSubmit
}: {
  onSubmit: (v: z.infer<typeof schema>) => Promise<void> | void;
}) {
  const form = useAppForm({
    defaultValues: { phone: '', note: '', agree: false },
    validators: { onSubmit: schema },
    onSubmit: ({ value }) => onSubmit(value)
  });
  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        void form.handleSubmit();
      }}
    >
      <form.AppField
        name='phone'
        children={(f) => <f.TextField label='Mobile number' required description='For the rider' />}
      />
      <form.AppField name='note' children={(f) => <f.TextareaField label='Note' />} />
      <form.AppField name='agree' children={(f) => <f.CheckboxField label='I agree' />} />
      <form.AppForm>
        <form.SubmitButton>Save</form.SubmitButton>
      </form.AppForm>
    </form>
  );
}

describe('useAppForm fields', () => {
  it('shows the Zod messages on submit and links them to the inputs', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<PhoneForm onSubmit={onSubmit} />);
    await user.click(screen.getByRole('button', { name: 'Save' }));

    expect(await screen.findByText('Enter a 10-digit mobile number')).toBeInTheDocument();
    expect(screen.getByText('Please accept the terms')).toBeInTheDocument();
    const phone = screen.getByLabelText(/Mobile number/);
    expect(phone).toHaveAttribute('aria-invalid', 'true');
    expect(phone).toHaveAccessibleDescription('For the rider Enter a 10-digit mobile number');
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('submits the typed values and shows loading while saving', async () => {
    const user = userEvent.setup();
    let finish: () => void = () => {};
    const onSubmit = vi.fn(() => new Promise<void>((resolve) => (finish = resolve)));
    render(<PhoneForm onSubmit={onSubmit} />);

    await user.type(screen.getByLabelText(/Mobile number/), '9876543210');
    await user.type(screen.getByLabelText('Note'), 'Ring twice');
    await user.click(screen.getByRole('checkbox', { name: 'I agree' }));
    await user.click(screen.getByRole('button', { name: 'Save' }));

    await waitFor(() =>
      expect(onSubmit).toHaveBeenCalledWith({
        phone: '9876543210',
        note: 'Ring twice',
        agree: true
      })
    );
    const button = screen.getByRole('button', { name: 'Save' });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-busy', 'true');
    await act(async () => finish());
    await waitFor(() => expect(button).not.toBeDisabled());
  });
});
