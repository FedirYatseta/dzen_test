import axios from 'axios'
import { clearToken, readToken } from '../features/auth/tokenStorage.ts'

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '',
})

api.interceptors.request.use((request) => {
  const token = readToken()
  if (token) request.headers.Authorization = `Bearer ${token}`
  return request
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const url = error.config?.url ?? ''
    if (error.response?.status === 401 && !url.endsWith('/api/auth/login')) {
      clearToken()
      window.dispatchEvent(new Event('inventory:unauthorized'))
    }
    return Promise.reject(error)
  },
)
