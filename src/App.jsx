import { lazy, Suspense, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { loadCatalog } from './api/catalog.js'
import { useAuth } from './features/auth/AuthProvider.jsx'
import { selectCatalogReady } from './features/catalog/catalogSlice.js'
import { useI18n } from './i18n/LocaleProvider.jsx'
import './App.css'
import LoginPage from './components/LoginPage.jsx'
import Sidebar from './components/Sidebar.jsx'
import Topbar from './components/Topbar.jsx'

const DashboardPage = lazy(() => import('./components/DashboardPage.jsx'))
const OrdersPage = lazy(() => import('./components/OrdersPage.jsx'))
const ProductsPage = lazy(() => import('./components/ProductsPage.jsx'))

const PageFallback = () => {
  const { t } = useI18n()

  return (
    <main className="inventory__main inventory__main--loading col" aria-busy="true">
      <p className="inventory__loading" role="status">
        <span className="inventory__loading-spinner" aria-hidden="true" />
        {t('loading')}
      </p>
    </main>
  )
}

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

const InventoryApp = () => {
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(loadCatalog())
  }, [dispatch])

  return (
    <div className="inventory">
      <Topbar />
      <div className="inventory__layout row g-0">
        <Sidebar />
        <PageRoutes />
      </div>
    </div>
  )
}

const App = () => {
  const { token } = useAuth()

  return (
    <BrowserRouter>
      {token ? <InventoryApp /> : <LoginPage />}
    </BrowserRouter>
  )
}

export default App
