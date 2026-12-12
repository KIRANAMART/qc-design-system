import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Checkbox } from './checkbox.js';

describe('Checkbox', () => {
  it('toggles and reports the new value', async () => {
    const onChange = vi.fn();
    render(<Checkbox aria-label='Veg only' onCheckedChange={onChange} />);
    const box = screen.getByRole('checkbox', { name: 'Veg only' });
    await userEvent.click(box);
    expect(onChange).toHaveBeenCalledWith(true, expect.anything());
    expect(box).toHaveAttribute('aria-checked', 'true');
  });

  it('does not toggle when disabled', async () => {
    const onChange = vi.fn();
    render(<Checkbox aria-label='Veg only' disabled onCheckedChange={onChange} />);
    await userEvent.click(screen.getByRole('checkbox', { name: 'Veg only' }));
    expect(onChange).not.toHaveBeenCalled();
  });
});
