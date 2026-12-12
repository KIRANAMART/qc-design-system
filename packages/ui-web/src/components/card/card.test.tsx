import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Skeleton } from '../skeleton/skeleton.js';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './card.js';

describe('Card', () => {
  it('renders its parts', () => {
    render(
      <Card>
        <CardHeader>
          <CardTitle>Today&apos;s sales</CardTitle>
          <CardDescription>All dark stores</CardDescription>
        </CardHeader>
        <CardContent>₹1,24,500</CardContent>
      </Card>
    );
    expect(screen.getByText("Today's sales")).toBeInTheDocument();
    expect(screen.getByText('₹1,24,500')).toBeInTheDocument();
  });

  it('skeleton is a muted pulsing block', () => {
    render(<Skeleton data-testid='sk' className='h-4 w-20' />);
    expect(screen.getByTestId('sk')).toHaveClass('animate-pulse', 'bg-muted');
  });
});
