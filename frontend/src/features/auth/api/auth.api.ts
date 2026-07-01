import { apiClient } from '@/lib/api-client'
import type { AuthResponse, LoginRequest } from '@/features/auth/types/auth.types'

export function login(request: LoginRequest): Promise<AuthResponse> {
  return apiClient<AuthResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify(request),
    skipAuth: true,
  })
}
