import { apiClient } from '@/lib/api-client'
import type {
  CreateUserRequest,
  UpdateProfileRequest,
  UpdateUserRequest,
  User,
} from '@/features/auth/types/auth.types'

export function getUsers(): Promise<User[]> {
  return apiClient<User[]>('/users')
}

export function getCurrentUser(): Promise<User> {
  return apiClient<User>('/users/me')
}

export function updateProfile(data: UpdateProfileRequest): Promise<User> {
  return apiClient<User>('/users/me', {
    method: 'PUT',
    body: JSON.stringify(data),
  })
}

export function getUserById(id: string): Promise<User> {
  return apiClient<User>(`/users/${id}`)
}

export function createUser(data: CreateUserRequest): Promise<User> {
  return apiClient<User>('/users', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

export function updateUser(id: string, data: UpdateUserRequest): Promise<User> {
  return apiClient<User>(`/users/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  })
}

export function deleteUser(id: string): Promise<void> {
  return apiClient<void>(`/users/${id}`, { method: 'DELETE' })
}

export const userKeys = {
  all: ['users'] as const,
  lists: () => [...userKeys.all, 'list'] as const,
  detail: (id: string) => [...userKeys.all, 'detail', id] as const,
  me: () => [...userKeys.all, 'me'] as const,
}
