import { Building2 } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useAuth } from '@/features/auth/context/AuthContext'

export function DashboardPage() {
  const { user } = useAuth()

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, {user?.fullName}.</p>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
            <Building2 className="h-6 w-6 text-primary" aria-hidden />
          </div>
          <div>
            <CardTitle>Business OS</CardTitle>
            <CardDescription>
              Modular operational platform for small and medium businesses.
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            You are signed in as <span className="font-medium text-foreground">{user?.role}</span>.
            Use the sidebar to manage system users.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
