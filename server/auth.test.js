import { describe, expect, it } from 'vitest'
import { authenticate, verifyToken } from './auth.js'
import { config } from './config.js'

describe('authenticate', () => {
  it('returns a token that names the signed-in user', () => {
    const token = authenticate(config.authUsername, config.authPassword)

    expect(verifyToken(token).sub).toBe(config.authUsername)
  })

  it('rejects a wrong password', () => {
    expect(authenticate(config.authUsername, 'wrong-password')).toBeNull()
  })
})
