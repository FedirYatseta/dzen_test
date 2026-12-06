import type { OrderProduct } from '../../api/orderProducts.ts'
import DeleteButton from '../../components/DeleteButton.tsx'
import ProductThumbnail from '../../components/ProductThumbnail.tsx'
import { useI18n } from '../../contexts/locale'

const OrderProductRow = ({ product }: { product: OrderProduct }) => {
  const { t } = useI18n()

  return (
  <article className="inventory__order-product">
    <span
      className={`inventory__status-dot ${
        product.isNew
          ? 'inventory__status-dot--free'
          : 'inventory__status-dot--repair'
      }`}
    />
    <ProductThumbnail />
    <div className="inventory__order-product-info">
      <b>{product.title}</b>
      <small>{`SN-${product.serialNumber}`}</small>
    </div>
    <span
      className={`inventory__order-product-state ${
        product.isNew
          ? 'inventory__order-product-state--free'
          : 'inventory__order-product-state--repair'
      }`}
    >
      {product.isNew ? t('products.freeLabel') : t('products.repair')}
    </span>
    <DeleteButton label={t('orders.deleteProduct')} />
  </article>
  )
}

export default OrderProductRow
