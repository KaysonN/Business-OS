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
import {
  AUTH_STORAGE_KEY,
  type LoginRequest,
  type StoredAuth,
  type User,
} from '@/features/auth/types/auth.types'

interface AuthContextValue {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (credentials: LoginRequest) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

function readStoredAuth(): StoredAuth | null {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as StoredAuth
    if (!parsed.accessToken || !parsed.user) return null
    if (new Date(parsed.expiresAt) <= new Date()) return null
    return parsed
  } catch {
    return null
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => readStoredAuth()?.user ?? null)
  const [isLoading, setIsLoading] = useState(true)

  const logout = useCallback(() => {
    localStorage.removeItem(AUTH_STORAGE_KEY)
    setUser(null)
  }, [])

  const login = useCallback(async (credentials: LoginRequest) => {
    const response = await loginRequest(credentials)
    const stored: StoredAuth = {
      accessToken: response.accessToken,
      expiresAt: response.expiresAt,
      user: response.user,
    }
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(stored))
    setUser(response.user)
  }, [])

  useEffect(() => {
    const stored = readStoredAuth()
    setUser(stored?.user ?? null)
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
      isAuthenticated: !!user,
      isLoading,
      login,
      logout,
    }),
    [user, isLoading, login, logout],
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
