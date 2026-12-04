import OrderProductRow from './OrderProductRow.jsx'

const OrderDetails = ({ order, products, onClose }) => (
  <section
    className="inventory__order-details"
    aria-label={`Товары в приходе ${order.title}`}
  >
    <button
      className="inventory__order-details-close"
      type="button"
      aria-label="Закрыть список товаров"
      onClick={onClose}
    >
      ×
    </button>
    <header className="inventory__order-details-header">
      <h2>{order.title}</h2>
      <button className="inventory__order-add" type="button">
        <span className="inventory__order-add-icon" aria-hidden="true">+</span>
        Добавить продукт
      </button>
    </header>
    <div className="inventory__order-product-list">
      {products.length ? (
        products.map((product) => (
          <OrderProductRow product={product} key={product.id} />
        ))
      ) : (
        <p className="inventory__order-empty">
          В этом приходе пока нет товаров.
        </p>
      )}
    </div>
  </section>
)

export default OrderDetails
