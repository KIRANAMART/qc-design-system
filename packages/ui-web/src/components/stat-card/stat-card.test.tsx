import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { StatCard } from './stat-card.js';

describe('StatCard', () => {
  it('shows label, value and a good rise', () => {
    render(<StatCard label='Orders today' value='1,284' delta={12.5} deltaLabel='vs yesterday' />);
    expect(screen.getByText('Orders today')).toBeInTheDocument();
    expect(screen.getByText('1,284')).toBeInTheDocument();
    const trend = screen.getByText('12.5%').closest('[data-trend]');
    expect(trend).toHaveAttribute('data-trend', 'good');
    expect(trend).toHaveTextContent('Up 12.5%');
  });

  it('treats a fall as good when inverted', () => {
    render(<StatCard label='Cancellations' value='12' delta={-3} invertDelta />);
    expect(screen.getByText('3%').closest('[data-trend]')).toHaveAttribute('data-trend', 'good');
  });

  it('shows skeletons while loading', () => {
    const { container } = render(<StatCard label='Revenue' value='₹0' loading />);
    expect(screen.queryByText('₹0')).not.toBeInTheDocument();
    expect(container.querySelector('[aria-busy=true]')).not.toBeNull();
  });
});
