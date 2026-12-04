import './App.css'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import OrdersPage from './components/OrdersPage.jsx'
import ProductsPage from './components/ProductsPage.jsx'
import Sidebar from './components/Sidebar.jsx'
import Topbar from './components/Topbar.jsx'

const PageRoutes = () => {
  const location = useLocation()
  const pageKey = location.pathname.startsWith('/orders')
    ? '/orders'
    : location.pathname

  return (
    <div className="inventory__pages col" key={pageKey}>
      <Routes location={location}>
        <Route path="/orders/:orderId?" element={<OrdersPage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/" element={<Navigate to="/products" replace />} />
        <Route path="*" element={<Navigate to="/products" replace />} />
      </Routes>
    </div>
  )
}

const App = () => (
  <BrowserRouter>
    <div className="inventory">
      <Topbar />
      <div className="inventory__layout row g-0">
        <Sidebar />
        <PageRoutes />
      </div>
    </div>
  </BrowserRouter>
)

export default App
