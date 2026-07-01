import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { usePermissions } from '@/features/auth/hooks/usePermissions'
import type { User } from '@/features/auth/types/auth.types'
import {
  createUser,
  deleteUser,
  getUsers,
  updateUser,
  userKeys,
} from '@/features/users/api/users.api'
import { UserForm } from '@/features/users/components/UserForm'
import type { UserFormValues } from '@/features/users/schemas/user.schema'

type FormMode = 'closed' | 'create' | 'edit'

export function UsersPage() {
  const queryClient = useQueryClient()
  const { canManageUsers, hasPermission } = usePermissions()
  const canUpdateUsers = hasPermission('users:update')
  const canDeleteUsers = hasPermission('users:delete')
  const [formMode, setFormMode] = useState<FormMode>('closed')
  const [selectedUser, setSelectedUser] = useState<User | null>(null)

  const { data: users = [], isLoading, error } = useQuery({
    queryKey: userKeys.lists(),
    queryFn: getUsers,
  })

  const createMutation = useMutation({
    mutationFn: createUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userKeys.lists() })
      setFormMode('closed')
    },
  })

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Parameters<typeof updateUser>[1] }) =>
      updateUser(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userKeys.lists() })
      setFormMode('closed')
      setSelectedUser(null)
    },
  })

  const deleteMutation = useMutation({
    mutationFn: deleteUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userKeys.lists() })
    },
  })

  const handleCreate = async (values: UserFormValues & { password?: string }) => {
    await createMutation.mutateAsync({
      username: values.username,
      email: values.email,
      fullName: values.fullName,
      password: values.password!,
      role: values.role,
    })
  }

  const handleUpdate = async (values: UserFormValues & { password?: string }) => {
    if (!selectedUser) return
    await updateMutation.mutateAsync({
      id: selectedUser.id,
      data: {
        username: values.username,
        email: values.email,
        fullName: values.fullName,
        role: values.role,
        isActive: values.isActive,
        password: values.password,
      },
    })
  }

  const openCreate = () => {
    setSelectedUser(null)
    setFormMode('create')
  }

  const openEdit = (user: User) => {
    setSelectedUser(user)
    setFormMode('edit')
  }

  const closeForm = () => {
    setFormMode('closed')
    setSelectedUser(null)
  }

  const handleDelete = async (user: User) => {
    if (!window.confirm(`Delete user "${user.fullName}"?`)) return
    await deleteMutation.mutateAsync(user.id)
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Users</h1>
          <p className="text-muted-foreground">Manage system user accounts.</p>
        </div>
        {formMode === 'closed' && canManageUsers && (
          <Button onClick={openCreate}>
            <Plus className="h-4 w-4" aria-hidden />
            New user
          </Button>
        )}
      </div>

      {formMode !== 'closed' && (
        <Card>
          <CardHeader>
            <CardTitle>{formMode === 'create' ? 'Create user' : 'Edit user'}</CardTitle>
            <CardDescription>
              {formMode === 'create'
                ? 'Add a new user to the system.'
                : 'Update user details and access.'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <UserForm
              mode={formMode}
              initialData={selectedUser ?? undefined}
              onSubmit={formMode === 'create' ? handleCreate : handleUpdate}
              onCancel={closeForm}
            />
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>All users</CardTitle>
          <CardDescription>{users.length} registered account(s)</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading && <p className="text-sm text-muted-foreground">Loading users...</p>}
          {error && (
            <p className="text-sm text-destructive">Failed to load users. Please try again.</p>
          )}
          {!isLoading && !error && (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Username</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                  {(canUpdateUsers || canDeleteUsers) && (
                    <TableHead className="text-right">Actions</TableHead>
                  )}
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell className="font-medium">{user.username}</TableCell>
                    <TableCell>{user.fullName}</TableCell>
                    <TableCell className="text-muted-foreground">{user.email}</TableCell>
                    <TableCell>
                      <Badge variant={user.role === 'Admin' ? 'default' : 'secondary'}>
                        {user.role}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={user.isActive ? 'success' : 'destructive'}>
                        {user.isActive ? 'Active' : 'Inactive'}
                      </Badge>
                    </TableCell>
                    {(canUpdateUsers || canDeleteUsers) && (
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          {canUpdateUsers && (
                            <Button variant="ghost" size="icon" onClick={() => openEdit(user)} aria-label={`Edit ${user.fullName}`}>
                              <Pencil className="h-4 w-4" />
                            </Button>
                          )}
                          {canDeleteUsers && (
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleDelete(user)}
                              aria-label={`Delete ${user.fullName}`}
                            >
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    )}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
