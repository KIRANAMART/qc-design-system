import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Badge } from './badge.js';

describe('Badge', () => {
  it('renders quick-commerce variants with token classes', () => {
    render(
      <>
        <Badge variant='eta'>10 MINS</Badge>
        <Badge variant='discount'>7% OFF</Badge>
      </>
    );
    expect(screen.getByText('10 MINS')).toHaveClass(
      'bg-delivery-eta',
      'text-delivery-eta-foreground'
    );
    expect(screen.getByText('7% OFF')).toHaveClass('bg-discount', 'text-discount-foreground');
  });
});
