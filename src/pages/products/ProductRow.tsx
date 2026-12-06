import { useI18n } from '../../contexts/locale'
import { typeLabel } from '../../i18n/messages.ts'
import {
  formatDate,
  getDefaultPrice,
  getUsdPrice,
} from '../../utils/productFormatters.ts'
import DeleteButton from '../../components/DeleteButton.tsx'
import type { Product } from '../../types/catalog.ts'
import ProductThumbnail from '../../components/ProductThumbnail.tsx'

const ProductRow = (product: Product) => {
  const { locale, t } = useI18n()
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
          {isNew ? t('products.free') : t('products.repair')}
        </span>
      </div>
      <div className="inventory__guarantee">
        <span><small>{t('products.from')}</small> {formatDate(guarantee.start)}</span>
        <span><small>{t('products.to')}</small> {formatDate(guarantee.end)}</span>
      </div>
      <div className="inventory__condition">
        <b>{isNew ? t('products.new') : t('products.used')}</b>
      </div>
      <div className="inventory__price">
        <small>{`${usdPrice.value} $`}</small>
        <b>{`${defaultPrice.value} ${defaultPrice.symbol}`}</b>
      </div>
      <div className="inventory__group">
        <b>{typeLabel(locale, type)}</b>
      </div>
      <div className="inventory__specification">
        <b>{specification || '—'}</b>
      </div>
      <div className="inventory__assignment">—</div>
      <div className="inventory__incoming">
        <b>{t('products.order', { id: order })}</b>
      </div>
      <time className="inventory__row-date" dateTime={date.replace(' ', 'T')}>
        {formatDate(date)}
      </time>
      <DeleteButton label={t('products.delete')} />
    </article>
  )
}

export default ProductRow
