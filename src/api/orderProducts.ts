import { api } from './client.ts'

export type OrderProduct = {
  title: string
  serialNumber: number
  isNew: number
}

export const orderProductsQuery = `
  query OrderProducts($orderId: Int!) {
    orderProducts(orderId: $orderId) {
      title
      serialNumber
      isNew
    }
  }
`

type OrderProductsResponse = {
  data?: {
    orderProducts: OrderProduct[]
  }
  errors?: { message: string }[]
}

export const loadOrderProducts = async (orderId: number) => {
  const { data } = await api.post<OrderProductsResponse>('/api/graphql', {
    query: orderProductsQuery,
    variables: { orderId },
  })
  if (data.errors || !data.data) throw new Error('GraphQL request failed')
  return data.data.orderProducts
}
