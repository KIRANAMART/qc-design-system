import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './tabs.js';

describe('Tabs', () => {
  it('switches panels', async () => {
    render(
      <Tabs defaultValue='active'>
        <TabsList>
          <TabsTrigger value='active'>Active orders</TabsTrigger>
          <TabsTrigger value='past'>Past orders</TabsTrigger>
        </TabsList>
        <TabsContent value='active'>3 active</TabsContent>
        <TabsContent value='past'>12 past</TabsContent>
      </Tabs>
    );
    expect(screen.getByText('3 active')).toBeVisible();
    await userEvent.click(screen.getByRole('tab', { name: 'Past orders' }));
    expect(screen.getByText('12 past')).toBeVisible();
  });
});
