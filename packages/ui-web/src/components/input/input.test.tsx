import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Input } from './input.js';

describe('Input', () => {
  it('accepts typing', async () => {
    render(<Input aria-label='Pincode' />);
    await userEvent.type(screen.getByLabelText('Pincode'), '560034');
    expect(screen.getByLabelText('Pincode')).toHaveValue('560034');
  });

  it('can be disabled', () => {
    render(<Input aria-label='Pincode' disabled />);
    expect(screen.getByLabelText('Pincode')).toBeDisabled();
  });
});
