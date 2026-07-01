import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useAuth } from '@/features/auth/context/AuthContext'
import { ProfileForm } from '@/features/profile/components/ProfileForm'
import type { ProfileFormValues } from '@/features/profile/schemas/profile.schema'
import { getCurrentUser, updateProfile, userKeys } from '@/features/users/api/users.api'

export function ProfilePage() {
  const { user, updateSessionUser } = useAuth()
  const queryClient = useQueryClient()

  const { data: profile, isLoading, error } = useQuery({
    queryKey: userKeys.me(),
    queryFn: getCurrentUser,
    initialData: user ?? undefined,
  })

  const updateMutation = useMutation({
    mutationFn: updateProfile,
    onSuccess: (updatedUser) => {
      updateSessionUser(updatedUser)
      queryClient.setQueryData(userKeys.me(), updatedUser)
    },
  })

  const handleSubmit = async (values: ProfileFormValues & { password?: string }) => {
    await updateMutation.mutateAsync({
      username: values.username,
      email: values.email,
      fullName: values.fullName,
      password: values.password,
    })
  }

  if (isLoading) {
    return <p className="text-sm text-muted-foreground">Loading profile...</p>
  }

  if (error || !profile) {
    return <p className="text-sm text-destructive">Failed to load profile. Please try again.</p>
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">My profile</h1>
        <p className="text-muted-foreground">Update your account details and password.</p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between gap-4">
            <div>
              <CardTitle>{profile.fullName}</CardTitle>
              <CardDescription>@{profile.username}</CardDescription>
            </div>
            <Badge variant={profile.role === 'Admin' ? 'default' : 'secondary'}>
              {profile.role}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <ProfileForm initialData={profile} onSubmit={handleSubmit} />
        </CardContent>
      </Card>
    </div>
  )
}
