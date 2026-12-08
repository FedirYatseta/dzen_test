import type { ReactNode } from 'react'
import { AuthProvider } from './auth/index.ts'
import { LocaleProvider } from './locale/index.ts'

export const AppProviders = ({ children }: { children: ReactNode }) => (
  <LocaleProvider>
    <AuthProvider>
      {children}
    </AuthProvider>
  </LocaleProvider>
)
