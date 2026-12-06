import { ChevronRight, List } from 'lucide-react'
import { useI18n } from '../../contexts/locale'
import { productCountWord } from '../../i18n/messages.ts'
import {
  formatLongDate,
  formatShortDate,
  formatUahAmount,
  formatUsdAmount,
  sumPrices,
} from '../../utils/productFormatters.ts'
import type { Order, Product } from '../../types/catalog.ts'
import DeleteButton from '../../components/DeleteButton.tsx'

const OrderRow = ({
  order,
  products,
  selected,
  onSelect,
  onDelete,
}: {
  order: Order
  products: Product[]
  selected: boolean
  onSelect: () => void
  onDelete: (order: Order) => void
}) => {
  const { locale, t } = useI18n()
  const productsForOrder = products.filter((product) => product.order === order.id)
  const productsLabel = productCountWord(productsForOrder.length, locale)
  const totalByCurrency = (currency: string) => sumPrices(productsForOrder, currency)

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
        aria-label={t('orders.open', { title: order.title })}
        aria-pressed={selected}
      >
        <h2 className="inventory__order-title">{order.title}</h2>
        <div className="inventory__order-products">
          <span className="inventory__order-list-icon" aria-hidden="true">
            <List />
          </span>
          <span>
            <b>{productsForOrder.length}</b>
            <small>{productsLabel}</small>
          </span>
        </div>
        <span className="inventory__order-date">
          <time dateTime={order.date.replace(' ', 'T')}>
            {formatLongDate(order.date, locale)}
          </time>
          <small>{formatShortDate(order.date)}</small>
        </span>
        <div className="inventory__order-price">
          <small>{formatUsdAmount(totalByCurrency('USD'))}</small>
          <b>{formatUahAmount(totalByCurrency('UAH'))}</b>
        </div>
        {selected && <ChevronRight className="inventory__order-arrow" aria-hidden="true" />}
      </button>
      <DeleteButton label={t('orders.delete')} onClick={() => onDelete(order)} />
    </article>
  )
}

export default OrderRow
