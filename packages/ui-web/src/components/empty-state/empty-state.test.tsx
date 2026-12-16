import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { EmptyState } from './empty-state.js';

describe('EmptyState', () => {
  it('renders title, description and action; hides the icon from screen readers', () => {
    const { container } = render(
      <EmptyState
        icon={<svg data-testid='icon' />}
        title='No orders yet'
        description='New orders show up here.'
        action={<button>Refresh</button>}
      />
    );
    expect(screen.getByRole('heading', { name: 'No orders yet' })).toBeInTheDocument();
    expect(screen.getByText('New orders show up here.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Refresh' })).toBeInTheDocument();
    expect(container.querySelector('[aria-hidden=true]')).toContainElement(
      screen.getByTestId('icon')
    );
  });
});
