import { useCallback, useEffect, useMemo, useState } from 'react'
import { requestToken } from '../../api/auth.js'
import { clearToken, readToken, writeToken } from '../../features/auth/tokenStorage.js'
import { disconnectSessionSocket } from '../../features/sessions/useSessionCount.js'
import { AuthContext } from './AuthContext.js'

export const AuthProvider = ({ children }) => {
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

  const login = useCallback(async (username, password) => {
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
