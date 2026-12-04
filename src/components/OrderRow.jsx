import {
  formatLongDate,
  formatShortDate,
  formatUahAmount,
  formatUsdAmount,
} from '../utils/productFormatters.js'
import DeleteButton from './DeleteButton.jsx'

const OrderRow = ({ order, products, selected, onSelect, onDelete }) => {
  const productsForOrder = products.filter((product) => product.order === order.id)
  const productsLabel =
    productsForOrder.length === 1 ? 'Продукт' : 'Продукта'
  const totalByCurrency = (currency) =>
    productsForOrder.reduce((total, product) => {
      const price = product.price.find((item) => item.symbol === currency)
      return total + (price?.value ?? 0)
    }, 0)

  return (
    <article
      className={`inventory__order${
        selected ? ' inventory__order--selected' : ''
      }`}
    >
      <button
        className="inventory__order-select"
        type="button"
        onClick={onSelect}
        aria-label={`Открыть приход: ${order.title}`}
        aria-pressed={selected}
      >
        <h2 className="inventory__order-title">{order.title}</h2>
        <div className="inventory__order-products">
          <span className="inventory__order-list-icon" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span>
            <b>{productsForOrder.length}</b>
            <small>{productsLabel}</small>
          </span>
        </div>
        <span className="inventory__order-date">
          <time dateTime={order.date.replace(' ', 'T')}>
            {formatLongDate(order.date)}
          </time>
          <small>{formatShortDate(order.date)}</small>
        </span>
        <div className="inventory__order-price">
          <small>{formatUsdAmount(totalByCurrency('USD'))}</small>
          <b>{formatUahAmount(totalByCurrency('UAH'))}</b>
        </div>
      </button>
      <DeleteButton label="Удалить приход" onClick={() => onDelete(order)} />
    </article>
  )
}

export default OrderRow
