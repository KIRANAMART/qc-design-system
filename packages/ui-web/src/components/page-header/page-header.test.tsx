import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PageHeader } from './page-header.js';

describe('PageHeader', () => {
  it('renders one h1 with description and actions', () => {
    render(
      <PageHeader title='Products' description='All products' actions={<button>Add</button>} />
    );
    expect(screen.getByRole('heading', { level: 1, name: 'Products' })).toBeInTheDocument();
    expect(screen.getByText('All products')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Add' })).toBeInTheDocument();
  });

  it('leaves out empty slots', () => {
    const { container } = render(<PageHeader title='Orders' />);
    expect(container.querySelector('[data-slot=page-header-actions]')).toBeNull();
  });
});
