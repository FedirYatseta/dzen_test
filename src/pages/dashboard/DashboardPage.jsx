import { useSelector } from 'react-redux'
import { selectOrders } from '../../features/orders/ordersSlice.js'
import { selectProducts } from '../../features/products/productsSlice.js'
import { useI18n } from '../../contexts/locale'
import OrdersMap from './OrdersMap.jsx'
import OrderTotalsChart from './OrderTotalsChart.jsx'

const DashboardPage = () => {
  const { t } = useI18n()
  const orders = useSelector(selectOrders)
  const products = useSelector(selectProducts)

  return (
    <main className="inventory__main inventory__main--dashboard col" id="dashboard">
      <div className="inventory__title-row">
        <h1>{t('dashboard.title')}</h1>
      </div>
      <OrderTotalsChart orders={orders} products={products} />
      <OrdersMap orders={orders} />
    </main>
  )
}

export default DashboardPage
