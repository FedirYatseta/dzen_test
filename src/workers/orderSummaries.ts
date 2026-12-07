import type { Order, Product } from '../types/catalog.ts'
import { sumPrices } from '../utils/productFormatters.ts'

export type OrderSummary = {
  id: number
  title: string
  count: number
  usd: number
  uah: number
}

export const summarizeOrders = (
  orders: Pick<Order, 'id' | 'title'>[],
  products: Pick<Product, 'order' | 'price'>[],
): OrderSummary[] =>
  orders.map((order) => {
    const related = products.filter((product) => product.order === order.id)
    return {
      id: order.id,
      title: order.title,
      count: related.length,
      usd: sumPrices(related, 'USD'),
      uah: sumPrices(related, 'UAH'),
    }
  })
