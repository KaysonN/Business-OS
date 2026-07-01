import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Loader2 } from 'lucide-react'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import type { User } from '@/features/auth/types/auth.types'
import {
  createUserSchema,
  userFormSchema,
  type UserFormValues,
} from '@/features/users/schemas/user.schema'
import { ApiClientError } from '@/lib/api-client'

interface UserFormProps {
  mode: 'create' | 'edit'
  initialData?: User
  onSubmit: (values: UserFormValues & { password?: string }) => Promise<void>
  onCancel: () => void
}

export function UserForm({ mode, initialData, onSubmit, onCancel }: UserFormProps) {
  const schema = mode === 'create' ? createUserSchema : userFormSchema
  const [error, setError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<UserFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      username: initialData?.username ?? '',
      email: initialData?.email ?? '',
      fullName: initialData?.fullName ?? '',
      password: '',
      role: (initialData?.role as 'Admin' | 'User') ?? 'User',
      isActive: initialData?.isActive ?? true,
    },
  })

  useEffect(() => {
    reset({
      username: initialData?.username ?? '',
      email: initialData?.email ?? '',
      fullName: initialData?.fullName ?? '',
      password: '',
      role: (initialData?.role as 'Admin' | 'User') ?? 'User',
      isActive: initialData?.isActive ?? true,
    })
  }, [initialData, reset])

  const handleFormSubmit = async (values: UserFormValues) => {
    setError(null)
    try {
      await onSubmit({
        ...values,
        password: values.password || undefined,
      })
    } catch (err) {
      if (err instanceof ApiClientError) {
        setError(err.message)
      } else {
        setError('Unable to save user. Please try again.')
      }
      throw err
    }
  }

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="username">Username</Label>
          <Input id="username" autoComplete="off" {...register('username')} />
          {errors.username && (
            <p className="text-sm text-destructive">{errors.username.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="fullName">Full name</Label>
          <Input id="fullName" {...register('fullName')} />
          {errors.fullName && (
            <p className="text-sm text-destructive">{errors.fullName.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" {...register('email')} />
          {errors.email && (
            <p className="text-sm text-destructive">{errors.email.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">
            Password {mode === 'edit' && '(leave blank to keep current)'}
          </Label>
          <Input id="password" type="password" {...register('password')} />
          {errors.password && (
            <p className="text-sm text-destructive">{errors.password.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="role">Role</Label>
          <select
            id="role"
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            {...register('role')}
          >
            <option value="User">User</option>
            <option value="Admin">Admin</option>
          </select>
          {errors.role && (
            <p className="text-sm text-destructive">{errors.role.message}</p>
          )}
        </div>

        {mode === 'edit' && (
          <div className="flex items-center gap-2 sm:col-span-2">
            <input
              id="isActive"
              type="checkbox"
              className="h-4 w-4 rounded border-input"
              {...register('isActive')}
            />
            <Label htmlFor="isActive">Active account</Label>
          </div>
        )}
      </div>

      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
              Saving...
            </>
          ) : mode === 'create' ? (
            'Create user'
          ) : (
            'Save changes'
          )}
        </Button>
      </div>
    </form>
  )
}
