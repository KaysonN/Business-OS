export const Permissions = {
  DashboardView: 'dashboard:view',
  UsersRead: 'users:read',
  UsersCreate: 'users:create',
  UsersUpdate: 'users:update',
  UsersDelete: 'users:delete',
  ProfileRead: 'profile:read',
  ProfileUpdate: 'profile:update',
} as const

export type Permission = (typeof Permissions)[keyof typeof Permissions]

export const RolePermissions: Record<string, Permission[]> = {
  Admin: Object.values(Permissions),
  User: [Permissions.DashboardView, Permissions.ProfileRead, Permissions.ProfileUpdate],
}

export function getPermissionsForRole(role: string): Permission[] {
  return RolePermissions[role] ?? RolePermissions.User
}
