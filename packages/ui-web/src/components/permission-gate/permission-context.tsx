'use client';

import * as React from 'react';

const PermissionContext = React.createContext<readonly string[]>([]);

/** Give the signed-in user's permission codes to every PermissionGate below. */
function PermissionProvider({
  permissions,
  children
}: {
  permissions: readonly string[];
  children: React.ReactNode;
}) {
  return <PermissionContext.Provider value={permissions}>{children}</PermissionContext.Provider>;
}

function usePermissions(): readonly string[] {
  return React.useContext(PermissionContext);
}

export { PermissionProvider, usePermissions };
