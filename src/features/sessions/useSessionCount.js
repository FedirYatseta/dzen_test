import { useEffect, useState } from 'react'
import { io } from 'socket.io-client'

const socketUrl = import.meta.env.VITE_SOCKET_URL ?? 'http://localhost:3001'
const socketKey = '__inventorySessionSocket'

if (!globalThis[socketKey]) {
  globalThis[socketKey] = io(socketUrl)
}

const socket = globalThis[socketKey]

export const useSessionCount = () => {
  const [sessions, setSessions] = useState(0)

  useEffect(() => {
    const onSessions = (count) => setSessions(count)

    socket.on('sessions', onSessions)

    return () => {
      socket.off('sessions', onSessions)
    }
  }, [])

  return sessions
}
