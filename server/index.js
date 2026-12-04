import { createServer } from 'node:http'
import { Server } from 'socket.io'
import { config } from './config.js'

const httpServer = createServer()
const io = new Server(httpServer, {
  cors: {
    origin: config.clientOrigins,
  },
})

let sessions = 0

const publishSessions = () => {
  io.emit('sessions', sessions)
}

io.on('connection', (socket) => {
  sessions += 1
  publishSessions()

  socket.on('disconnect', () => {
    sessions = Math.max(0, sessions - 1)
    publishSessions()
  })
})

httpServer.listen(config.port, config.host, () => {
  console.log(`Session socket listening on ${config.host}:${config.port}`)
})
