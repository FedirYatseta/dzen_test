import { lazy, Suspense } from 'react'
import { useSelector } from 'react-redux'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { selectCatalogReady } from '../features/catalog/catalogSlice.ts'
import PageFallback from './PageFallback.tsx'

const DashboardPage = lazy(() => import('../pages/dashboard/DashboardPage.tsx'))
const OrdersPage = lazy(() => import('../pages/orders/OrdersPage.tsx'))
const ProductsPage = lazy(() => import('../pages/products/ProductsPage.tsx'))

const PageRoutes = () => {
  const catalogReady = useSelector(selectCatalogReady)
  const location = useLocation()
  const pageKey = location.pathname.startsWith('/orders')
    ? '/orders'
    : location.pathname

  return (
    <div className="inventory__pages col" key={pageKey}>
      <Suspense fallback={<PageFallback />}>
        {catalogReady ? (
          <Routes location={location}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/orders/:orderId?" element={<OrdersPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/" element={<Navigate to="/products" replace />} />
            <Route path="*" element={<Navigate to="/products" replace />} />
          </Routes>
        ) : (
          <PageFallback />
        )}
      </Suspense>
    </div>
  )
}

export default PageRoutes
