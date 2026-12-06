import { useEffect, useState } from 'react'
import { io } from 'socket.io-client'

const socketUrl = import.meta.env.VITE_SOCKET_URL || undefined
const socketKey = '__inventorySessionSocket'

const sessionSocket = (token) => {
  const existing = globalThis[socketKey]
  if (existing) {
    existing.auth = { token }
    if (!existing.connected) existing.connect()
    return existing
  }

  const socket = io(socketUrl, { auth: { token } })
  globalThis[socketKey] = socket
  return socket
}

export const disconnectSessionSocket = () => {
  globalThis[socketKey]?.disconnect()
}

export const useSessionCount = (token) => {
  const [sessions, setSessions] = useState(0)

  useEffect(() => {
    if (!token) return undefined

    const socket = sessionSocket(token)
    const onSessions = (count) => setSessions(count)
    socket.on('sessions', onSessions)

    return () => {
      socket.off('sessions', onSessions)
    }
  }, [token])

  return sessions
}
