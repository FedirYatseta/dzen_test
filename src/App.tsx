import { BrowserRouter } from 'react-router-dom'
import { useAuth } from './contexts/auth'
import './App.css'
import InventoryApp from './components/InventoryApp.tsx'
import LoginPage from './pages/login/LoginPage.tsx'

const App = () => {
  const { token } = useAuth()

  return (
    <BrowserRouter>
      {token ? <InventoryApp /> : <LoginPage />}
    </BrowserRouter>
  )
}

export default App
