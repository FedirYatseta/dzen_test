import { useState } from 'react'
import { useSelector } from 'react-redux'
import { selectProducts } from '../features/products/productsSlice.js'
import ProductFilters from './ProductFilters.jsx'
import ProductTable from './ProductTable.jsx'

const ProductsPage = () => {
  const products = useSelector(selectProducts)
  const types = [...new Set(products.map(({ type }) => type))]
  const [selectedType, setSelectedType] = useState('')
  const filteredProducts = products.filter(
    ({ type }) => !selectedType || type === selectedType,
  )

  return (
    <main className="inventory__main col" id="products">
      <div className="inventory__title-row">
        <h1>Продукты <span>{`/ ${filteredProducts.length}`}</span></h1>
        <ProductFilters
          types={types}
          selectedType={selectedType}
          onTypeChange={setSelectedType}
        />
      </div>
      <ProductTable products={filteredProducts} />
    </main>
  )
}

export default ProductsPage
