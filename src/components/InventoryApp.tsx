import { useAppDispatch } from '../app/store.ts'
import { useEffect } from 'react'
import { loadCatalog } from '../api/catalog.ts'
import PageRoutes from './PageRoutes.tsx'
import Sidebar from './Sidebar.tsx'
import Topbar from './Topbar.tsx'

const InventoryApp = () => {
  const dispatch = useAppDispatch()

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
