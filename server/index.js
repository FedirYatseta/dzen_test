import { createServer } from 'node:http'
import { Server } from 'socket.io'
import { listOrders, listProducts, removeOrder } from './catalog.js'
import { config } from './config.js'
import { serveClient } from './static.js'

const sendJson = (res, status, body) => {
  res.writeHead(status, { 'Content-Type': 'application/json' })
  res.end(JSON.stringify(body))
}

const applyCors = (req, res) => {
  const origin = req.headers.origin
  if (origin && config.clientOrigins.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin)
    res.setHeader('Vary', 'Origin')
  }
  res.setHeader('Access-Control-Allow-Methods', 'GET, DELETE, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
}

const httpServer = createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`)
  if (url.pathname.startsWith('/socket.io')) return

  applyCors(req, res)

  if (req.method === 'OPTIONS') {
    res.writeHead(204)
    res.end()
    return
  }

  if (req.method === 'GET' && url.pathname === '/api/orders') {
    sendJson(res, 200, listOrders())
    return
  }

  if (req.method === 'GET' && url.pathname === '/api/products') {
    sendJson(res, 200, listProducts())
    return
  }

  const orderMatch = url.pathname.match(/^\/api\/orders\/(\d+)$/)
  if (req.method === 'DELETE' && orderMatch) {
    const removed = removeOrder(Number(orderMatch[1]))
    if (!removed) {
      sendJson(res, 404, { message: 'Order not found' })
      return
    }
    res.writeHead(204)
    res.end()
    return
  }

  if (url.pathname.startsWith('/api')) {
    sendJson(res, 404, { message: 'Not found' })
    return
  }

  serveClient(req, res, url.pathname)
})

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
  console.log(`API and session socket listening on ${config.host}:${config.port}`)
})
