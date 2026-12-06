import { X } from 'lucide-react'
import type { OrderProduct } from '../../api/orderProducts.ts'
import { useI18n } from '../../contexts/locale'
import type { Order } from '../../types/catalog.ts'
import OrderProductRow from './OrderProductRow.tsx'

const OrderDetails = ({
  order,
  products,
  onClose,
}: {
  order: Order
  products: OrderProduct[] | null
  onClose: () => void
}) => {
  const { t } = useI18n()

  return (
  <section
    className="inventory__order-details"
    aria-label={t('orders.details', { title: order.title })}
  >
    <button
      className="inventory__order-details-close"
      type="button"
      aria-label={t('orders.close')}
      onClick={onClose}
    >
      <X aria-hidden="true" />
    </button>
    <header className="inventory__order-details-header">
      <h2>{order.title}</h2>
    </header>
    <div className="inventory__order-product-list">
      {products === null ? null : products.length ? (
        products.map((product, index) => (
          <OrderProductRow product={product} key={`${product.serialNumber}-${index}`} />
        ))
      ) : (
        <p className="inventory__order-empty">
          {t('orders.empty')}
        </p>
      )}
    </div>
  </section>
  )
}

export default OrderDetails
