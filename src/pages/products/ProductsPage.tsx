import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { readProductType, writeProductType } from '../../features/products/productTypeStorage.ts'
import { selectProducts } from '../../features/products/productsSlice.ts'
import { useI18n } from '../../contexts/locale'
import ProductFilters from './ProductFilters.tsx'
import ProductTable from './ProductTable.tsx'

const ProductsPage = () => {
  const { t } = useI18n()
  const products = useSelector(selectProducts)
  const types = [...new Set(products.map(({ type }) => type))]
  const [selectedType, setSelectedType] = useState(readProductType)
  const filteredProducts = products.filter(
    ({ type }) => !selectedType || type === selectedType,
  )

  const changeType = (type: string) => {
    writeProductType(type)
    setSelectedType(type)
  }

  useEffect(() => {
    if (!selectedType || products.length === 0) return
    const typeExists = products.some((product) => product.type === selectedType)
    if (typeExists) return
    setSelectedType('')
    writeProductType('')
  }, [products, selectedType])

  return (
    <main className="inventory__main col" id="products">
      <div className="inventory__title-row">
        <h1>{t('products.title')} <span>{`/ ${filteredProducts.length}`}</span></h1>
        <ProductFilters
          types={types}
          selectedType={selectedType}
          onTypeChange={changeType}
        />
      </div>
      <ProductTable products={filteredProducts} />
    </main>
  )
}

export default ProductsPage
