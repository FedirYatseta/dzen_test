import type { Edge, Node } from '@xyflow/react'
import type { Order, Product } from '../../types/catalog.ts'

export type CatalogNodeData = {
  label: string
  kind: 'order' | 'product'
  orderId?: number
}

export type CatalogFlowNode = Node<CatalogNodeData, 'catalog'>

const columnGap = 280
const rowGap = 64
const groupGap = 24

export const catalogGraph = (
  orders: Pick<Order, 'id' | 'title'>[],
  products: Pick<Product, 'id' | 'title' | 'order'>[],
) => {
  const nodes: CatalogFlowNode[] = []
  const edges: Edge[] = []
  let y = 0

  for (const order of orders) {
    const related = products.filter((product) => product.order === order.id)
    const rows = Math.max(related.length, 1)
    nodes.push({
      id: `order-${order.id}`,
      type: 'catalog',
      position: { x: 0, y: y + ((rows - 1) * rowGap) / 2 },
      data: { label: order.title, kind: 'order', orderId: order.id },
    })
    related.forEach((product, index) => {
      nodes.push({
        id: `product-${product.id}`,
        type: 'catalog',
        position: { x: columnGap, y: y + index * rowGap },
        data: { label: product.title, kind: 'product' },
      })
      edges.push({
        id: `order-${order.id}-product-${product.id}`,
        source: `order-${order.id}`,
        target: `product-${product.id}`,
        style: { stroke: '#79bd36', strokeWidth: 2 },
      })
    })
    y += rows * rowGap + groupGap
  }

  return { nodes, edges }
}
