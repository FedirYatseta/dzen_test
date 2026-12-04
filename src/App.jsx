import './App.css'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import OrdersPage from './components/OrdersPage.jsx'
import ProductsPage from './components/ProductsPage.jsx'
import Sidebar from './components/Sidebar.jsx'
import Topbar from './components/Topbar.jsx'

const App = () => (
  <BrowserRouter>
    <div className="inventory">
      <Topbar />
      <div className="inventory__layout row g-0">
        <Sidebar />
        <Routes>
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/" element={<Navigate to="/products" replace />} />
          <Route path="*" element={<Navigate to="/products" replace />} />
        </Routes>
      </div>
    </div>
  </BrowserRouter>
)

export default App
