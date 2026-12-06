import { useI18n } from '../../contexts/locale'
import type { Product } from '../../types/catalog.ts'
import ProductRow from './ProductRow.tsx'

const ProductTable = ({ products }: { products: Product[] }) => {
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
