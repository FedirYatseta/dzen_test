import { AuthProvider } from './auth/index.js'
import { LocaleProvider } from './locale/index.js'

export const AppProviders = ({ children }) => (
  <LocaleProvider>
    <AuthProvider>
      {children}
    </AuthProvider>
  </LocaleProvider>
)
