export const AUTH_STORAGE_KEY = 'businessos_auth'

export interface User {
  id: string
  username: string
  email: string
  fullName: string
  role: string
  isActive: boolean
  createdAt: string
  updatedAt?: string | null
}

export interface AuthResponse {
  accessToken: string
  expiresAt: string
  user: User
  permissions: string[]
}

export interface StoredAuth {
  accessToken: string
  expiresAt: string
  user: User
  permissions: string[]
}

export interface ApiError {
  title?: string
  detail?: string
  status?: number
  errors?: Record<string, string[]>
}

export interface LoginRequest {
  login: string
  password: string
}

export interface CreateUserRequest {
  username: string
  email: string
  fullName: string
  password: string
  role: string
}

export interface UpdateUserRequest {
  username: string
  email: string
  fullName: string
  role: string
  isActive: boolean
  password?: string
}

export interface UpdateProfileRequest {
  username: string
  email: string
  fullName: string
  password?: string
}
