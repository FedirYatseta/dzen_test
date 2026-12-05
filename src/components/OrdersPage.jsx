import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import { deleteOrder } from '../api/catalog.js'
import { selectOrders } from '../features/orders/ordersSlice.js'
import { useI18n } from '../i18n/LocaleProvider.jsx'
import { selectProducts } from '../features/products/productsSlice.js'
import DeleteOrderDialog from './DeleteOrderDialog.jsx'
import OrderDetails from './OrderDetails.jsx'
import OrderRow from './OrderRow.jsx'
import OrderTotalsChart from './OrderTotalsChart.jsx'

const OrdersPage = () => {
  const { t } = useI18n()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { orderId } = useParams()
  const orders = useSelector(selectOrders)
  const products = useSelector(selectProducts)
  const [orderToDelete, setOrderToDelete] = useState(null)
  const selectedOrderId = Number(orderId)
  const selectedOrder = orders.find(({ id }) => id === selectedOrderId)
  const selectedProducts = products.filter(
    (product) => product.order === selectedOrder?.id,
  )

  const confirmDelete = async () => {
    await dispatch(deleteOrder(orderToDelete.id))
    if (selectedOrder?.id === orderToDelete.id) navigate('/orders')
    setOrderToDelete(null)
  }

  return (
    <main className="inventory__main inventory__main--orders col" id="orders">
      <div className="inventory__title-row inventory__title-row--orders">
        <button
          className="inventory__add-button"
          type="button"
          aria-label={t('orders.add')}
        >
          +
        </button>
        <h1>{t('orders.title')} <span>{`/ ${orders.length}`}</span></h1>
      </div>
      <OrderTotalsChart orders={orders} products={products} />
      <div
        className={`inventory__orders-layout${
          selectedOrder ? ' inventory__orders-layout--selected' : ''
        }`}
      >
        <section className="inventory__orders" aria-label={t('orders.list')}>
          {orders.map((order) => (
            <OrderRow
              order={order}
              products={products}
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
            products={selectedProducts}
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
