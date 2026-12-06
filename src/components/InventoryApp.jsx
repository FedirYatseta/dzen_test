import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { loadCatalog } from '../api/catalog.js'
import PageRoutes from './PageRoutes.jsx'
import Sidebar from './Sidebar.jsx'
import Topbar from './Topbar.jsx'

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

export default InventoryApp
