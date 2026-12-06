import { api } from './client.js'

export const requestToken = async (username, password) => {
  const response = await api.post('/api/auth/login', { username, password })
  return response.data.token
}
