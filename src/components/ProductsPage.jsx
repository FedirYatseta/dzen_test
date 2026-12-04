import { useState } from 'react'
import { useSelector } from 'react-redux'
import { selectProducts } from '../features/products/productsSlice.js'
import ProductFilters from './ProductFilters.jsx'
import ProductTable from './ProductTable.jsx'

const ProductsPage = () => {
  const products = useSelector(selectProducts)
  const types = [...new Set(products.map(({ type }) => type))]
  const specifications = [
    ...new Set(products.map(({ specification }) => specification)),
  ]
  const [selectedType, setSelectedType] = useState(types[0] ?? '')
  const [selectedSpecification, setSelectedSpecification] = useState(
    specifications[0] ?? '',
  )
  const filteredProducts = products.filter(
    ({ type, specification }) =>
      (!selectedType || type === selectedType) &&
      (!selectedSpecification || specification === selectedSpecification),
  )

  return (
    <main className="inventory__main col" id="products">
      <div className="inventory__title-row">
        <h1>Продукты <span>{`/ ${filteredProducts.length}`}</span></h1>
        <ProductFilters
          types={types}
          specifications={specifications}
          selectedType={selectedType}
          selectedSpecification={selectedSpecification}
          onTypeChange={setSelectedType}
          onSpecificationChange={setSelectedSpecification}
        />
      </div>
      <ProductTable products={filteredProducts} />
    </main>
  )
}

export default ProductsPage
