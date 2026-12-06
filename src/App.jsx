import { BrowserRouter } from 'react-router-dom'
import { useAuth } from './contexts/auth'
import './App.css'
import InventoryApp from './components/InventoryApp.jsx'
import LoginPage from './pages/login/LoginPage.jsx'

const App = () => {
  const { token } = useAuth()

  return (
    <BrowserRouter>
      {token ? <InventoryApp /> : <LoginPage />}
    </BrowserRouter>
  )
}

export default App
