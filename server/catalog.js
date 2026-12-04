import { orders as initialOrders } from '../src/data/orders.js'
import { products as initialProducts } from '../src/data/products.js'

let orders = structuredClone(initialOrders)
let products = structuredClone(initialProducts)

export const listOrders = () => orders

export const listProducts = () => products

export const removeOrder = (id) => {
  const exists = orders.some((order) => order.id === id)
  if (!exists) return false

  orders = orders.filter((order) => order.id !== id)
  products = products.filter((product) => product.order !== id)
  return true
}
