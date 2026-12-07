import type { Order, Product } from '../types/catalog.ts'
import { summarizeOrders, type OrderSummary } from './orderSummaries.ts'

export const summarizeOrdersOffThread = (
  orders: Pick<Order, 'id' | 'title'>[],
  products: Pick<Product, 'order' | 'price'>[],
) => new Promise<OrderSummary[]>((resolve, reject) => {
  const worker = new Worker(new URL('./orderSummaries.worker.ts', import.meta.url), {
    type: 'module',
  })
  worker.onmessage = (event: MessageEvent<OrderSummary[]>) => {
    worker.terminate()
    resolve(event.data)
  }
  worker.onerror = () => {
    worker.terminate()
    reject(new Error('Order summary worker failed'))
  }
  worker.postMessage([orders, products] satisfies Parameters<typeof summarizeOrders>)
})
