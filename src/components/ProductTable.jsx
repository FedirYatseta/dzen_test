import { useI18n } from '../i18n/LocaleProvider.jsx'
import ProductRow from './ProductRow.jsx'

const ProductTable = ({ products }) => {
  const { t } = useI18n()

  return (
  <section className="inventory__table" aria-label={t('products.list')}>
    {products.map((product) => (
      <ProductRow {...product} key={product.id} />
    ))}
  </section>
  )
}

export default ProductTable
