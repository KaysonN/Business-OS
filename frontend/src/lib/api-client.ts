import type { ApiError } from '@/features/auth/types/auth.types'
import { AUTH_STORAGE_KEY } from '@/features/auth/types/auth.types'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '/api'

type ApiClientOptions = RequestInit & {
  skipAuth?: boolean
}

export class ApiClientError extends Error {
  status: number
  body: ApiError

  constructor(status: number, body: ApiError) {
    super(body.detail ?? body.title ?? 'Request failed')
    this.status = status
    this.body = body
  }
}

export async function apiClient<T>(
  path: string,
  options: ApiClientOptions = {},
): Promise<T> {
  const { skipAuth = false, headers: initHeaders, ...rest } = options
  const headers = new Headers(initHeaders)

  if (!headers.has('Content-Type') && rest.body) {
    headers.set('Content-Type', 'application/json')
  }

  if (!skipAuth) {
    const token = getStoredToken()
    if (token) {
      headers.set('Authorization', `Bearer ${token}`)
    }
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...rest,
    headers,
  })

  if (response.status === 401 && !skipAuth) {
    clearStoredAuth()
    window.dispatchEvent(new CustomEvent('auth:unauthorized'))
  }

  if (response.status === 204) {
    return undefined as T
  }

  const data = response.headers.get('content-type')?.includes('application/json')
    ? await response.json()
    : null

  if (!response.ok) {
    throw new ApiClientError(response.status, (data as ApiError) ?? { detail: 'Request failed' })
  }

  return data as T
}

function getStoredToken(): string | null {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as { accessToken?: string }
    return parsed.accessToken ?? null
  } catch {
    return null
  }
}

function clearStoredAuth(): void {
  localStorage.removeItem(AUTH_STORAGE_KEY)
}
