import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { io } from 'socket.io-client'
import { authenticate } from './auth.js'
import { config } from './config.js'
import { createApiServer } from './index.js'

const nextCount = (socket) => new Promise((resolve, reject) => {
  const timer = setTimeout(() => reject(new Error('timed out waiting for the tab count')), 3000)
  socket.once('sessions', (count) => {
    clearTimeout(timer)
    resolve(count)
  })
})

describe('open tabs', () => {
  let api
  let baseUrl
  let token

  beforeAll(async () => {
    api = createApiServer()
    await new Promise((resolve) => {
      api.httpServer.listen(0, '127.0.0.1', resolve)
    })
    baseUrl = `http://127.0.0.1:${api.httpServer.address().port}`
    token = authenticate(config.authUsername, config.authPassword)
  })

  afterAll(async () => {
    await new Promise((resolve) => {
      api.io.close(resolve)
    })
  })

  it('counts each connection and removes it when the tab closes', async () => {
    const first = io(baseUrl, { auth: { token }, autoConnect: false, transports: ['websocket'] })
    const opened = nextCount(first)
    first.connect()
    expect(await opened).toBe(1)

    const second = io(baseUrl, { auth: { token }, autoConnect: false, transports: ['websocket'] })
    const firstSeesSecond = nextCount(first)
    const secondOpened = nextCount(second)
    second.connect()
    expect(await firstSeesSecond).toBe(2)
    expect(await secondOpened).toBe(2)

    const firstSeesClose = nextCount(first)
    second.disconnect()
    expect(await firstSeesClose).toBe(1)
    first.disconnect()
  })
})
