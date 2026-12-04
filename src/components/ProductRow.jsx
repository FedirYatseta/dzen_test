import {
  formatDate,
  getDefaultPrice,
  getUsdPrice,
} from '../utils/productFormatters.js'
import DeleteButton from './DeleteButton.jsx'
import ProductThumbnail from './ProductThumbnail.jsx'

const ProductRow = (product) => {
  const {
    serialNumber,
    isNew,
    title,
    type,
    specification,
    guarantee,
    order,
    date,
  } = product
  const defaultPrice = getDefaultPrice(product)
  const usdPrice = getUsdPrice(product)

  return (
    <article className="inventory__row">
      <span
        className={`inventory__status-dot ${
          isNew ? 'inventory__status-dot--free' : 'inventory__status-dot--repair'
        }`}
      />
      <ProductThumbnail />
      <div className="inventory__product">
        <b>{title}</b>
        <small>{`SN-${serialNumber}`}</small>
      </div>
      <div className="inventory__state">
        <span className={isNew ? 'inventory__state--free' : 'inventory__state--repair'}>
          {isNew ? 'свободен' : 'В ремонте'}
        </span>
      </div>
      <div className="inventory__guarantee">
        <span><small>с</small> {formatDate(guarantee.start)}</span>
        <span><small>по</small> {formatDate(guarantee.end)}</span>
      </div>
      <div className="inventory__condition">
        <b>{isNew ? 'новый' : 'Б/У'}</b>
      </div>
      <div className="inventory__price">
        <small>{`${usdPrice.value} $`}</small>
        <b>{`${defaultPrice.value} ${defaultPrice.symbol}`}</b>
      </div>
      <div className="inventory__group">
        <b>{type}</b>
      </div>
      <div className="inventory__specification">
        <b>{specification || '—'}</b>
      </div>
      <div className="inventory__assignment">—</div>
      <div className="inventory__incoming">
        <b>{`Приход / ${order}`}</b>
      </div>
      <time className="inventory__row-date" dateTime={date.replace(' ', 'T')}>
        {formatDate(date)}
      </time>
      <DeleteButton label="Удалити продукт" />
    </article>
  )
}

export default ProductRow
