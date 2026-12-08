import jwt from 'jsonwebtoken'
import { config } from './config.js'

export const authenticate = (username, password) => {
  if (username !== config.authUsername || password !== config.authPassword) return null
  return jwt.sign({ sub: username }, config.jwtSecret, { expiresIn: '12h' })
}

export const verifyToken = (token) => jwt.verify(token, config.jwtSecret)
