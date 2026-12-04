import { useState } from 'react'
import { useSelector } from 'react-redux'
import { selectOrders } from '../features/orders/ordersSlice.js'
import { selectProducts } from '../features/products/productsSlice.js'
import OrderDetails from './OrderDetails.jsx'
import OrderRow from './OrderRow.jsx'

const OrdersPage = () => {
  const orders = useSelector(selectOrders)
  const products = useSelector(selectProducts)
  const [selectedOrderId, setSelectedOrderId] = useState(null)
  const selectedOrder = orders.find(({ id }) => id === selectedOrderId)
  const selectedProducts = products.filter(
    (product) => product.order === selectedOrderId,
  )

  return (
    <main className="inventory__main inventory__main--orders col" id="orders">
      <div className="inventory__title-row inventory__title-row--orders">
        <button
          className="inventory__add-button"
          type="button"
          aria-label="Добавить приход"
        >
          +
        </button>
        <h1>Приходы <span>{`/ ${orders.length}`}</span></h1>
      </div>
      <div
        className={`inventory__orders-layout${
          selectedOrder ? ' inventory__orders-layout--selected' : ''
        }`}
      >
        <section className="inventory__orders" aria-label="Список приходов">
          {orders.map((order) => (
            <OrderRow
              order={order}
              products={products}
              selected={order.id === selectedOrderId}
              onSelect={() => setSelectedOrderId(order.id)}
              key={order.id}
            />
          ))}
        </section>
        {selectedOrder && (
          <OrderDetails
            order={selectedOrder}
            products={selectedProducts}
            onClose={() => setSelectedOrderId(null)}
          />
        )}
      </div>
    </main>
  )
}

export default OrdersPage
