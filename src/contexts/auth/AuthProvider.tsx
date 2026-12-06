import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { requestToken } from '../../api/auth.ts'
import { clearToken, readToken, writeToken } from '../../features/auth/tokenStorage.ts'
import { disconnectSessionSocket } from '../../features/sessions/useSessionCount.ts'
import { AuthContext } from './AuthContext.ts'

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [token, setToken] = useState(() => readToken())

  const endSession = useCallback(() => {
    clearToken()
    disconnectSessionSocket()
    setToken(null)
  }, [])

  useEffect(() => {
    window.addEventListener('inventory:unauthorized', endSession)
    return () => window.removeEventListener('inventory:unauthorized', endSession)
  }, [endSession])

  const login = useCallback(async (username: string, password: string) => {
    const nextToken = await requestToken(username, password)
    writeToken(nextToken)
    setToken(nextToken)
  }, [])

  const value = useMemo(
    () => ({ token, login, logout: endSession }),
    [token, login, endSession],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
