import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { formatINR } from './format-inr.js';
import { PriceTag } from './price-tag.js';

describe('formatINR', () => {
  it('uses Indian digit grouping with paise (KAN-52 AC 1)', () => {
    expect(formatINR(12345600)).toBe('₹1,23,456.00');
    expect(formatINR(1234567890)).toBe('₹1,23,45,678.90');
    expect(formatINR(99900)).toBe('₹999.00');
    expect(formatINR(5)).toBe('₹0.05');
    expect(formatINR(0)).toBe('₹0.00');
    expect(formatINR(-25050)).toBe('-₹250.50');
  });

  it('can hide paise', () => {
    expect(formatINR(12345600, { hidePaise: true })).toBe('₹1,23,456');
  });

  it('rejects non-integer paise (money is never a float)', () => {
    expect(() => formatINR(10.5)).toThrow(TypeError);
  });
});

describe('PriceTag', () => {
  it('renders the formatted price and struck MRP', () => {
    render(<PriceTag amount={12345600} mrp={15000000} />);
    expect(screen.getByText('₹1,23,456.00')).toBeInTheDocument();
    expect(screen.getByText('₹1,50,000.00').tagName).toBe('S');
  });

  it('hides MRP when it is not higher than the price', () => {
    render(<PriceTag amount={1000} mrp={1000} />);
    expect(screen.queryByText('MRP')).not.toBeInTheDocument();
  });
});
