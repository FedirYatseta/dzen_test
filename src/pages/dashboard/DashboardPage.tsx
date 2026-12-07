import { lazy, Suspense } from 'react'
import { useSelector } from 'react-redux'
import { selectOrderSummaries } from '../../features/orders/orderSummariesSlice.ts'
import { selectOrders } from '../../features/orders/ordersSlice.ts'
import { selectProducts } from '../../features/products/productsSlice.ts'
import { useI18n } from '../../contexts/locale'

const OrderTotalsChart = lazy(() => import('./OrderTotalsChart.tsx'))
const OrdersMap = lazy(() => import('./OrdersMap.tsx'))
const CatalogGraph = lazy(() => import('./CatalogGraph.tsx'))

const WidgetFallback = () => <div className="inventory__widget-fallback" aria-hidden="true" />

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
      <Suspense fallback={<WidgetFallback />}>
        <OrderTotalsChart summaries={summaries} />
      </Suspense>
      <Suspense fallback={<WidgetFallback />}>
        <OrdersMap orders={orders} />
      </Suspense>
      <Suspense fallback={<WidgetFallback />}>
        <CatalogGraph orders={orders} products={products} />
      </Suspense>
    </main>
  )
}

export default DashboardPage
