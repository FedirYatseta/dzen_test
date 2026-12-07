import { lazy, Suspense } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { useAuth } from './contexts/auth'
import './App.css'
import PageFallback from './components/PageFallback.tsx'

const InventoryApp = lazy(() => import('./components/InventoryApp.tsx'))
const LoginPage = lazy(() => import('./pages/login/LoginPage.tsx'))

const App = () => {
  const { token } = useAuth()

  return (
    <BrowserRouter>
      <Suspense fallback={<PageFallback />}>
        {token ? <InventoryApp /> : <LoginPage />}
      </Suspense>
    </BrowserRouter>
  )
}

export default App
