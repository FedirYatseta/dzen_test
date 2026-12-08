import { summarizeOrders } from './orderSummaries.ts'

self.onmessage = (event: MessageEvent<Parameters<typeof summarizeOrders>>) => {
  const [orders, products] = event.data
  self.postMessage(summarizeOrders(orders, products))
}
