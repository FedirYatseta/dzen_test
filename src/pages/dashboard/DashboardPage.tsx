import { useSelector } from 'react-redux'
import { selectOrderSummaries } from '../../features/orders/orderSummariesSlice.ts'
import { selectOrders } from '../../features/orders/ordersSlice.ts'
import { selectProducts } from '../../features/products/productsSlice.ts'
import { useI18n } from '../../contexts/locale'
import CatalogGraph from './CatalogGraph.tsx'
import OrdersMap from './OrdersMap.tsx'
import OrderTotalsChart from './OrderTotalsChart.tsx'

const DashboardPage = () => {
  const { t } = useI18n()
  const orders = useSelector(selectOrders)
  const products = useSelector(selectProducts)
  const summaries = useSelector(selectOrderSummaries)

  return (
    <main className="inventory__main inventory__main--dashboard col" id="dashboard">
      <div className="inventory__title-row">
        <h1>{t('dashboard.title')}</h1>
      </div>
      <OrderTotalsChart summaries={summaries} />
      <OrdersMap orders={orders} />
      <CatalogGraph orders={orders} products={products} />
    </main>
  )
}

export default DashboardPage
