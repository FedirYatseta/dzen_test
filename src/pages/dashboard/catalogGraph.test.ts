import { describe, expect, it } from 'vitest'
import { catalogGraph } from './catalogGraph.ts'

describe('catalog graph', () => {
  it('connects each product to its order and skips a product whose order is gone', () => {
    const graph = catalogGraph(
      [{ id: 1, title: 'Order 1' }],
      [
        { id: 10, title: 'Monitor', order: 1 },
        { id: 11, title: 'Loose', order: 9 },
      ],
    )

    expect(graph.nodes.map((node) => node.id)).toEqual(['order-1', 'product-10'])
    expect(graph.edges).toEqual([
      expect.objectContaining({ source: 'order-1', target: 'product-10' }),
    ])
  })
})
