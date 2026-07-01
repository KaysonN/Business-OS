import { Route, Routes, Navigate } from 'react-router-dom'
import { AppLayout } from '@/components/layouts/AppLayout'
import { GuestRoute, ProtectedRoute } from '@/features/auth/components/AuthGuards'
import { LoginPage } from '@/features/auth/pages/LoginPage'
import { DashboardPage } from '@/features/home/DashboardPage'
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
          <Route path="/users" element={<UsersPage />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}
