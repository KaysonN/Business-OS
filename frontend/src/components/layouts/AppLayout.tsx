import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { Building2, LayoutDashboard, LogOut, UserCircle, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ThemeSwitcher } from '@/components/theme-switcher'
import { Permissions } from '@/features/auth/constants/permissions.constants'
import { useAuth } from '@/features/auth/context/AuthContext'
import { usePermissions } from '@/features/auth/hooks/usePermissions'
import { cn } from '@/lib/utils'

const allNavItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true, permission: Permissions.DashboardView },
  { to: '/profile', label: 'Profile', icon: UserCircle, end: false, permission: Permissions.ProfileRead },
  { to: '/users', label: 'Users', icon: Users, end: false, permission: Permissions.UsersRead },
]

export function AppLayout() {
  const { user, logout } = useAuth()
  const { hasPermission } = usePermissions()
  const navigate = useNavigate()

  const navItems = allNavItems.filter((item) => hasPermission(item.permission))

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="flex min-h-screen bg-background">
      <aside className="hidden w-64 flex-col border-r border-border bg-card md:flex">
        <div className="flex h-16 items-center gap-2 border-b border-border px-6">
          <Building2 className="h-5 w-5 text-primary" aria-hidden />
          <span className="font-semibold text-foreground">Business OS</span>
        </div>
        <nav className="flex flex-1 flex-col gap-1 p-4">
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-primary/10 text-primary'
                    : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                )
              }
            >
              <Icon className="h-4 w-4" aria-hidden />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="border-t border-border p-4">
          <p className="truncate text-sm font-medium text-foreground">{user?.fullName}</p>
          <p className="truncate text-xs text-muted-foreground">{user?.email}</p>
          {user?.role && (
            <p className="mt-1 truncate text-xs text-muted-foreground">Role: {user.role}</p>
          )}
        </div>
      </aside>

      <div className="flex flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-border bg-card px-6">
          <div className="md:hidden">
            <span className="font-semibold text-foreground">Business OS</span>
          </div>
          <div className="ml-auto flex items-center gap-3">
            <ThemeSwitcher />
            <Button variant="outline" size="sm" onClick={handleLogout}>
              <LogOut className="h-4 w-4" aria-hidden />
              Sign out
            </Button>
          </div>
        </header>
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
