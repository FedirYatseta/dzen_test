import { Plus } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import { useAppDispatch } from '../../app/store.ts'
import { useAppEvent } from '../../events/useAppEvent.ts'
import { deleteOrder } from '../../api/catalog.ts'
import { loadOrderProducts, type OrderProduct } from '../../api/orderProducts.ts'
import { useI18n } from '../../contexts/locale'
import { selectOrderSummaries } from '../../features/orders/orderSummariesSlice.ts'
import { selectOrders } from '../../features/orders/ordersSlice.ts'
import { selectProducts } from '../../features/products/productsSlice.ts'
import type { Order } from '../../types/catalog.ts'
import DeleteOrderDialog from './DeleteOrderDialog.tsx'
import OrderDetails from './OrderDetails.tsx'
import OrderRow from './OrderRow.tsx'

const OrdersPage = () => {
  const { t } = useI18n()
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { orderId } = useParams()
  const orders = useSelector(selectOrders)
  const products = useSelector(selectProducts)
  const summaries = useSelector(selectOrderSummaries)
  const [orderToDelete, setOrderToDelete] = useState<Order | null>(null)
  const [orderProducts, setOrderProducts] = useState<OrderProduct[] | null>(null)
  const selectedOrderId = Number(orderId)
  const selectedOrder = orders.find(({ id }) => id === selectedOrderId)

  useEffect(() => {
    if (!selectedOrder) {
      setOrderProducts(null)
      return undefined
    }

    let ignore = false
    setOrderProducts(null)
    loadOrderProducts(selectedOrder.id)
      .then((items) => {
        if (!ignore) setOrderProducts(items)
      })
      .catch(() => {
        if (!ignore) setOrderProducts([])
      })

    return () => {
      ignore = true
    }
  }, [selectedOrder?.id])

  useAppEvent('order:deleted', ({ id }) => {
    if (selectedOrder?.id === id) navigate('/orders')
    setOrderToDelete(null)
  })

  const confirmDelete = async () => {
    if (!orderToDelete) return
    await dispatch(deleteOrder(orderToDelete.id))
  }

  return (
    <main className="inventory__main inventory__main--orders col" id="orders">
      <div className="inventory__title-row inventory__title-row--orders">
        <button
          className="inventory__add-button"
          type="button"
          aria-label={t('orders.add')}
        >
          <Plus aria-hidden="true" />
        </button>
        <h1>{t('orders.title')} <span>{`/ ${orders.length}`}</span></h1>
      </div>
      <div
        className={`inventory__orders-layout${
          selectedOrder ? ' inventory__orders-layout--selected' : ''
        }`}
      >
        {selectedOrder && (
          <button
            className="inventory__order-backdrop"
            type="button"
            aria-label={t('orders.close')}
            onClick={() => navigate('/orders')}
          />
        )}
        <section className="inventory__orders" aria-label={t('orders.list')}>
          {orders.map((order) => (
            <OrderRow
              order={order}
              summary={summaries.find((summary) => summary.id === order.id) ?? {
                id: order.id,
                title: order.title,
                count: 0,
                usd: 0,
                uah: 0,
              }}
              selected={order.id === selectedOrderId}
              onSelect={() => navigate(`/orders/${order.id}`)}
              onDelete={setOrderToDelete}
              key={order.id}
            />
          ))}
        </section>
        {selectedOrder && (
          <OrderDetails
            order={selectedOrder}
            products={orderProducts}
            onClose={() => navigate('/orders')}
          />
        )}
      </div>
      {orderToDelete && (
        <DeleteOrderDialog
          products={products.filter(
            (product) => product.order === orderToDelete.id,
          )}
          onCancel={() => setOrderToDelete(null)}
          onConfirm={confirmDelete}
        />
      )}
    </main>
  )
}

export default OrdersPage
