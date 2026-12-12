import { defineStepper } from '@stepperize/react';
import { render, screen, waitFor } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { z } from 'zod';
import { StepperNav } from './stepper.js';

const steps = [
  { id: 'address', title: 'Address' },
  { id: 'slot', title: 'Slot' },
  { id: 'payment', title: 'Payment' }
];

describe('StepperNav', () => {
  it('marks the current step and lets completed steps be selected', async () => {
    const user = userEvent.setup();
    const onStepSelect = vi.fn();
    const state = { address: 'complete', slot: 'current', payment: 'pending' } as const;
    render(
      <StepperNav
        steps={steps}
        stateOf={(id) => state[id as keyof typeof state]}
        onStepSelect={onStepSelect}
      />
    );

    expect(screen.getByRole('navigation', { name: 'Progress' })).toBeInTheDocument();
    expect(screen.getByText('Slot').closest('li')).toHaveAttribute('aria-current', 'step');
    expect(screen.queryByRole('button', { name: /Payment/ })).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Address, completed' }));
    expect(onStepSelect).toHaveBeenCalledWith('address');
  });
});

const flow = defineStepper([
  {
    id: 'address',
    title: 'Address',
    schema: z.object({ pincode: z.string().length(6, 'Enter a 6-digit pincode') })
  },
  { id: 'payment', title: 'Payment' }
]);

function Flow({ pincode }: { pincode: string }) {
  const stepper = flow.useStepper({ linear: true });
  return (
    <>
      <StepperNav steps={stepper.steps} stateOf={(id) => stepper.state(id as 'address')} />
      <button type='button' onClick={() => void stepper.next({ pincode })}>
        Next
      </button>
      {stepper.issues()?.map((i) => (
        <p key={i.message}>{i.message}</p>
      ))}
    </>
  );
}

describe('Stepper with Stepperize', () => {
  it('stays on the step while its schema fails', async () => {
    const user = userEvent.setup();
    render(<Flow pincode='56' />);
    await user.click(screen.getByRole('button', { name: 'Next' }));
    expect(await screen.findByText('Enter a 6-digit pincode')).toBeInTheDocument();
    expect(screen.getByText('Address').closest('li')).toHaveAttribute('aria-current', 'step');
  });

  it('moves on when the step is valid', async () => {
    const user = userEvent.setup();
    render(<Flow pincode='560034' />);
    await user.click(screen.getByRole('button', { name: 'Next' }));
    await waitFor(() =>
      expect(screen.getByText('Payment').closest('li')).toHaveAttribute('aria-current', 'step')
    );
  });
});
