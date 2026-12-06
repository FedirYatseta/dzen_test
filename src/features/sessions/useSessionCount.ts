import { useEffect, useState } from 'react'
import { io, type Socket } from 'socket.io-client'

const socketUrl = import.meta.env.VITE_SOCKET_URL || undefined
const socketKey = '__inventorySessionSocket'

type SessionGlobal = typeof globalThis & {
  __inventorySessionSocket?: Socket
}

const sessionGlobal = globalThis as SessionGlobal

const sessionSocket = (token: string) => {
  const existing = sessionGlobal[socketKey]
  if (existing) {
    existing.auth = { token }
    if (!existing.connected) existing.connect()
    return existing
  }

  const socket = io(socketUrl, { auth: { token } })
  sessionGlobal[socketKey] = socket
  return socket
}

export const disconnectSessionSocket = () => {
  sessionGlobal[socketKey]?.disconnect()
}

export const useSessionCount = (token: string | null) => {
  const [sessions, setSessions] = useState(0)

  useEffect(() => {
    if (!token) return undefined

    const socket = sessionSocket(token)
    const onSessions = (count: number) => setSessions(count)
    socket.on('sessions', onSessions)

    return () => {
      socket.off('sessions', onSessions)
    }
  }, [token])

  return sessions
}
