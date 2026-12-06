import { createContext, useContext, useEffect, useState } from 'react'
import { requestToken } from '../../api/auth.js'
import { disconnectSessionSocket } from '../sessions/useSessionCount.js'
import { clearToken, readToken, writeToken } from './tokenStorage.js'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => readToken())

  useEffect(() => {
    const onUnauthorized = () => {
      clearToken()
      disconnectSessionSocket()
      setToken(null)
    }

    window.addEventListener('inventory:unauthorized', onUnauthorized)
    return () => window.removeEventListener('inventory:unauthorized', onUnauthorized)
  }, [])

  const login = async (username, password) => {
    const nextToken = await requestToken(username, password)
    writeToken(nextToken)
    setToken(nextToken)
  }

  const logout = () => {
    clearToken()
    disconnectSessionSocket()
    setToken(null)
  }

  return (
    <AuthContext.Provider value={{ token, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}
