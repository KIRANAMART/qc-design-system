'use client';

import * as React from 'react';

import { hasPermission } from './has-permission.js';
import { usePermissions } from './permission-context.js';

type PermissionGateProps = {
  /** One code, or several. */
  permission: string | readonly string[];
  /** With several codes: `any` (default) needs one of them, `all` needs every one. */
  mode?: 'any' | 'all';
  /** Shown instead when the permission is missing (default: nothing). */
  fallback?: React.ReactNode;
  /** Codes to check against; defaults to the nearest PermissionProvider. */
  permissions?: readonly string[];
  children: React.ReactNode;
};

/**
 * Hides UI the user may not use. This only hides buttons and links; the server (requireAccess,
 * backend policies) is still the real check.
 */
function PermissionGate({
  permission,
  mode = 'any',
  fallback = null,
  permissions,
  children
}: PermissionGateProps) {
  const fromContext = usePermissions();
  const granted = permissions ?? fromContext;
  const needed = typeof permission === 'string' ? [permission] : permission;
  const check = (p: string) => hasPermission(granted, p);
  const allowed = needed.length > 0 && (mode === 'all' ? needed.every(check) : needed.some(check));
  return <>{allowed ? children : fallback}</>;
}

export { PermissionGate };
export type { PermissionGateProps };
