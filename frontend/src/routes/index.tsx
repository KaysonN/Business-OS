import { Route, Routes, Navigate } from 'react-router-dom'
import { AppLayout } from '@/components/layouts/AppLayout'
import { Permissions } from '@/features/auth/constants/permissions.constants'
import { GuestRoute, PermissionRoute, ProtectedRoute } from '@/features/auth/components/AuthGuards'
import { LoginPage } from '@/features/auth/pages/LoginPage'
import { DashboardPage } from '@/features/home/DashboardPage'
import { ProfilePage } from '@/features/profile/pages/ProfilePage'
import { UsersPage } from '@/features/users/pages/UsersPage'

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<GuestRoute />}>
        <Route path="/login" element={<LoginPage />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/" element={<DashboardPage />} />

          <Route element={<PermissionRoute permission={Permissions.ProfileRead} />}>
            <Route path="/profile" element={<ProfilePage />} />
          </Route>

          <Route element={<PermissionRoute permission={Permissions.UsersRead} />}>
            <Route path="/users" element={<UsersPage />} />
          </Route>
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}
