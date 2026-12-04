import ProductRow from './ProductRow.jsx'

const ProductTable = ({ products }) => (
  <section className="inventory__table" aria-label="Список продуктов">
    {products.map((product) => (
      <ProductRow {...product} key={product.id} />
    ))}
  </section>
)

export default ProductTable
