import DeleteButton from './DeleteButton.jsx'
import ProductThumbnail from './ProductThumbnail.jsx'

const OrderProductRow = ({ product }) => (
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
      {product.isNew ? 'Свободен' : 'В ремонте'}
    </span>
    <DeleteButton label="Удалить товар" />
  </article>
)

export default OrderProductRow
