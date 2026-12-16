/**
 * Permission match used by PermissionGate. A list may hold exact codes (`orders.cancel`),
 * a module wildcard (`orders.*`) or everything (`*`). Same rule as admin `src/lib/rbac/can.ts`.
 */
export function hasPermission(granted: readonly string[], permission: string): boolean {
  if (granted.includes('*') || granted.includes(permission)) return true;
  const moduleKey = permission.split('.')[0];
  return granted.includes(`${moduleKey}.*`);
}
