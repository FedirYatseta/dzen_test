import { api } from './client.ts'

export const requestToken = async (username: string, password: string) => {
  const response = await api.post('/api/auth/login', { username, password })
  return response.data.token
}
