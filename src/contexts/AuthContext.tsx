import { createContext, useContext, useMemo, type ReactNode } from 'react'
import { authService, type AuthUser } from '@/services/auth'

interface AuthContextValue {
  user: AuthUser
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const value = useMemo<AuthContextValue>(
    () => ({
      user: authService.getCurrentUser(),
      signOut: () => authService.signOut()
    }),
    []
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
