import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { hasPermission } from './has-permission.js';
import { PermissionProvider } from './permission-context.js';
import { PermissionGate } from './permission-gate.js';

describe('hasPermission', () => {
  it('matches exact codes, module wildcards and *', () => {
    expect(hasPermission(['orders.view'], 'orders.view')).toBe(true);
    expect(hasPermission(['orders.*'], 'orders.cancel')).toBe(true);
    expect(hasPermission(['*'], 'roles.manage')).toBe(true);
    expect(hasPermission(['orders.view'], 'orders.cancel')).toBe(false);
    expect(hasPermission([], 'orders.view')).toBe(false);
  });
});

describe('PermissionGate (KAN-52 AC 2)', () => {
  const gate = (granted: string[], ui: React.ReactNode) =>
    render(<PermissionProvider permissions={granted}>{ui}</PermissionProvider>);

  it('shows its content when the permission is there', () => {
    gate(
      ['orders.cancel'],
      <PermissionGate permission='orders.cancel'>Cancel order</PermissionGate>
    );
    expect(screen.getByText('Cancel order')).toBeInTheDocument();
  });

  it('hides its content when the permission is missing', () => {
    gate(['orders.view'], <PermissionGate permission='orders.cancel'>Cancel order</PermissionGate>);
    expect(screen.queryByText('Cancel order')).not.toBeInTheDocument();
  });

  it('hides its content with no provider (no permissions)', () => {
    render(<PermissionGate permission='orders.view'>Orders</PermissionGate>);
    expect(screen.queryByText('Orders')).not.toBeInTheDocument();
  });

  it('shows the fallback when missing', () => {
    gate(
      [],
      <PermissionGate permission='x.y' fallback='No access'>
        Secret
      </PermissionGate>
    );
    expect(screen.getByText('No access')).toBeInTheDocument();
    expect(screen.queryByText('Secret')).not.toBeInTheDocument();
  });

  it('supports any / all for several codes', () => {
    gate(
      ['orders.view'],
      <>
        <PermissionGate permission={['orders.view', 'orders.cancel']}>Any</PermissionGate>
        <PermissionGate permission={['orders.view', 'orders.cancel']} mode='all'>
          All
        </PermissionGate>
      </>
    );
    expect(screen.getByText('Any')).toBeInTheDocument();
    expect(screen.queryByText('All')).not.toBeInTheDocument();
  });

  it('prefers the permissions prop over the provider', () => {
    gate(
      ['*'],
      <PermissionGate permission='a.b' permissions={[]}>
        Hidden
      </PermissionGate>
    );
    expect(screen.queryByText('Hidden')).not.toBeInTheDocument();
  });
});
