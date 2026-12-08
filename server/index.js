import { createServer } from 'node:http'
import { pathToFileURL } from 'node:url'
import { Server } from 'socket.io'
import { authenticate, verifyToken } from './auth.js'
import { listOrders, listProducts, removeOrder } from './catalog.js'
import { executeOrderProducts } from './orderProducts.js'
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
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization')
}

const readJson = (req) => new Promise((resolve, reject) => {
  const chunks = []
  req.on('data', (chunk) => chunks.push(chunk))
  req.on('end', () => {
    try {
      const text = Buffer.concat(chunks).toString()
      resolve(text ? JSON.parse(text) : {})
    } catch (error) {
      reject(error)
    }
  })
  req.on('error', reject)
})

const authorized = (req) => {
  const header = req.headers.authorization ?? ''
  const token = header.startsWith('Bearer ') ? header.slice(7) : ''
  try {
    verifyToken(token)
    return true
  } catch {
    return false
  }
}

export const createApiServer = () => {
  const httpServer = createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`)
  if (url.pathname.startsWith('/socket.io')) return

  applyCors(req, res)

  if (req.method === 'OPTIONS') {
    res.writeHead(204)
    res.end()
    return
  }

  if (req.method === 'POST' && url.pathname === '/api/auth/login') {
    try {
      const body = await readJson(req)
      const token = authenticate(body.username, body.password)
      if (!token) {
        sendJson(res, 401, { message: 'Invalid credentials' })
        return
      }
      sendJson(res, 200, { token })
    } catch {
      sendJson(res, 400, { message: 'Invalid request' })
    }
    return
  }

  if (url.pathname.startsWith('/api') && !authorized(req)) {
    sendJson(res, 401, { message: 'Unauthorized' })
    return
  }

  if (req.method === 'POST' && url.pathname === '/api/graphql') {
    try {
      const body = await readJson(req)
      if (typeof body.query !== 'string') {
        sendJson(res, 400, { message: 'Invalid request' })
        return
      }
      sendJson(res, 200, await executeOrderProducts(body.query, body.variables))
    } catch {
      sendJson(res, 400, { message: 'Invalid request' })
    }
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
  pingInterval: 10000,
  pingTimeout: 5000,
})

let sessions = 0

const publishSessions = () => {
  io.emit('sessions', sessions)
}

io.use((socket, next) => {
  try {
    verifyToken(socket.handshake.auth?.token)
    next()
  } catch {
    next(new Error('Unauthorized'))
  }
})

  io.on('connection', (socket) => {
    sessions += 1
    publishSessions()

    socket.on('sync', () => {
      socket.emit('sessions', sessions)
    })

    socket.on('disconnect', () => {
      sessions = Math.max(0, sessions - 1)
      publishSessions()
    })
  })

  return { httpServer, io }
}

const isDirectRun = Boolean(process.argv[1])
  && import.meta.url === pathToFileURL(process.argv[1]).href

if (isDirectRun) {
  const { httpServer } = createApiServer()
  httpServer.listen(config.port, config.host, () => {
    console.log(`API and session socket listening on ${config.host}:${config.port}`)
  })
}
