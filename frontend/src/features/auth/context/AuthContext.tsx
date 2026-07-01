import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { login as loginRequest } from '@/features/auth/api/auth.api'
import { getPermissionsForRole } from '@/features/auth/constants/permissions.constants'
import {
  AUTH_STORAGE_KEY,
  type LoginRequest,
  type StoredAuth,
  type User,
} from '@/features/auth/types/auth.types'

interface AuthContextValue {
  user: User | null
  permissions: string[]
  isAuthenticated: boolean
  isLoading: boolean
  login: (credentials: LoginRequest) => Promise<void>
  logout: () => void
  updateSessionUser: (user: User) => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

function readStoredAuth(): StoredAuth | null {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as StoredAuth
    if (!parsed.accessToken || !parsed.user) return null
    if (new Date(parsed.expiresAt) <= new Date()) return null

    const permissions =
      parsed.permissions?.length > 0
        ? parsed.permissions
        : getPermissionsForRole(parsed.user.role)

    return { ...parsed, permissions }
  } catch {
    return null
  }
}

function persistAuth(stored: StoredAuth) {
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(stored))
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const initial = readStoredAuth()
  const [user, setUser] = useState<User | null>(() => initial?.user ?? null)
  const [permissions, setPermissions] = useState<string[]>(() => initial?.permissions ?? [])
  const [isLoading, setIsLoading] = useState(true)

  const logout = useCallback(() => {
    localStorage.removeItem(AUTH_STORAGE_KEY)
    setUser(null)
    setPermissions([])
  }, [])

  const login = useCallback(async (credentials: LoginRequest) => {
    const response = await loginRequest(credentials)
    const resolvedPermissions =
      response.permissions?.length > 0
        ? response.permissions
        : getPermissionsForRole(response.user.role)

    const stored: StoredAuth = {
      accessToken: response.accessToken,
      expiresAt: response.expiresAt,
      user: response.user,
      permissions: resolvedPermissions,
    }
    persistAuth(stored)
    setUser(response.user)
    setPermissions(resolvedPermissions)
  }, [])

  const updateSessionUser = useCallback(
    (nextUser: User) => {
      setUser(nextUser)
      const stored = readStoredAuth()
      if (stored) {
        persistAuth({ ...stored, user: nextUser })
      }
    },
    [],
  )

  useEffect(() => {
    const stored = readStoredAuth()
    setUser(stored?.user ?? null)
    setPermissions(stored?.permissions ?? [])
    setIsLoading(false)
  }, [])

  useEffect(() => {
    const handleUnauthorized = () => logout()
    window.addEventListener('auth:unauthorized', handleUnauthorized)
    return () => window.removeEventListener('auth:unauthorized', handleUnauthorized)
  }, [logout])

  const value = useMemo(
    () => ({
      user,
      permissions,
      isAuthenticated: !!user,
      isLoading,
      login,
      logout,
      updateSessionUser,
    }),
    [user, permissions, isLoading, login, logout, updateSessionUser],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
