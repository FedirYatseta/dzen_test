import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Background,
  Handle,
  Position,
  ReactFlow,
  type NodeMouseHandler,
  type NodeProps,
} from '@xyflow/react'
import { useI18n } from '../../contexts/locale'
import type { Order, Product } from '../../types/catalog.ts'
import { catalogGraph, type CatalogFlowNode } from './catalogGraph.ts'
import '@xyflow/react/dist/style.css'

const CatalogNode = ({ data }: NodeProps<CatalogFlowNode>) => (
  <div className={`inventory__graph-node inventory__graph-node--${data.kind}`} title={data.label}>
    {data.kind === 'product' && <Handle type="target" position={Position.Left} />}
    <span>{data.label}</span>
    {data.kind === 'order' && <Handle type="source" position={Position.Right} />}
  </div>
)

const nodeTypes = { catalog: CatalogNode }

const CatalogGraph = ({ orders, products }: { orders: Order[], products: Product[] }) => {
  const { t } = useI18n()
  const navigate = useNavigate()
  const { nodes, edges } = useMemo(
    () => catalogGraph(orders, products),
    [orders, products],
  )

  if (nodes.length === 0) return null

  const openOrder: NodeMouseHandler<CatalogFlowNode> = (_event, node) => {
    if (!node.data.orderId) return
    navigate(`/orders/${node.data.orderId}`)
  }

  return (
    <section className="inventory__graph-section" aria-label={t('dashboard.graph')}>
      <h2>{t('dashboard.graph')}</h2>
      <div className="inventory__graph">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          fitView
          nodesDraggable={false}
          nodesConnectable={false}
          elementsSelectable={false}
          onNodeClick={openOrder}
        >
          <Background bgColor="#ffffff" color="#d6e0e4" />
        </ReactFlow>
      </div>
    </section>
  )
}

export default CatalogGraph
