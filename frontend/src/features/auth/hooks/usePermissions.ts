import { useCallback, useMemo } from 'react'
import { useAuth } from '@/features/auth/context/AuthContext'
import type { Permission } from '@/features/auth/constants/permissions.constants'

export function usePermissions() {
  const { permissions } = useAuth()

  const hasPermission = useCallback(
    (permission: Permission | string) =>
      permissions.some((p) => p.toLowerCase() === permission.toLowerCase()),
    [permissions],
  )

  return useMemo(
    () => ({
      permissions,
      hasPermission,
      canReadUsers: hasPermission('users:read'),
      canManageUsers: hasPermission('users:create'),
      canUpdateProfile: hasPermission('profile:update'),
    }),
    [permissions, hasPermission],
  )
}
