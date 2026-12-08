import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest'
import { restoreCatalog } from './catalog.js'
import { config } from './config.js'
import { createApiServer } from './index.js'

const orderProductsQuery = `
  query OrderProducts($orderId: Int!) {
    orderProducts(orderId: $orderId) {
      title
      serialNumber
      isNew
    }
  }
`

describe('catalog API', () => {
  let api
  let baseUrl

  beforeAll(async () => {
    api = createApiServer()
    await new Promise((resolve) => {
      api.httpServer.listen(0, '127.0.0.1', resolve)
    })
    const address = api.httpServer.address()
    baseUrl = `http://127.0.0.1:${address.port}`
  })

  afterEach(() => {
    restoreCatalog()
  })

  afterAll(async () => {
    await new Promise((resolve) => {
      api.io.close(resolve)
    })
  })

  const login = (password = config.authPassword) => fetch(`${baseUrl}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username: config.authUsername, password }),
  })

  const authorized = async () => {
    const response = await login()
    const { token } = await response.json()
    return { Authorization: `Bearer ${token}` }
  }

  it('rejects an anonymous catalog request and a wrong password', async () => {
    const anonymous = await fetch(`${baseUrl}/api/orders`)
    const rejected = await login('wrong-password')

    expect(anonymous.status).toBe(401)
    expect(rejected.status).toBe(401)
  })

  it('returns orders, products, and only the requested product fields', async () => {
    const headers = await authorized()
    const orders = await fetch(`${baseUrl}/api/orders`, { headers })
    const products = await fetch(`${baseUrl}/api/products`, { headers })
    const graphql = await fetch(`${baseUrl}/api/graphql`, {
      method: 'POST',
      headers: { ...headers, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        query: orderProductsQuery,
        variables: { orderId: 1 },
      }),
    })
    const body = await graphql.json()

    expect((await orders.json()).map((order) => order.id)).toEqual([1, 2, 3])
    expect(await products.json()).toHaveLength(6)
    expect(body.data.orderProducts).toHaveLength(3)
    expect(Object.keys(body.data.orderProducts[0]).sort()).toEqual([
      'isNew',
      'serialNumber',
      'title',
    ])
  })

  it('removes one order together with its products', async () => {
    const headers = await authorized()

    const removed = await fetch(`${baseUrl}/api/orders/3`, { method: 'DELETE', headers })
    const orders = await fetch(`${baseUrl}/api/orders`, { headers })
    const products = await fetch(`${baseUrl}/api/products`, { headers })
    const missing = await fetch(`${baseUrl}/api/orders/3`, { method: 'DELETE', headers })

    expect(removed.status).toBe(204)
    expect((await orders.json()).map((order) => order.id)).toEqual([1, 2])
    expect((await products.json()).map((product) => product.id)).toEqual([1, 2, 3, 4, 5])
    expect(missing.status).toBe(404)
  })
})
