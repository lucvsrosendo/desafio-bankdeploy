import { describe, expect, it } from 'vitest'
import type { AccountUser } from '../../domain/session'
import { authenticate } from './login'

const account: AccountUser = {
  id: '1',
  email: 'nath@dio.bank',
  password: '123456',
  name: 'Nathaly Souza',
  balance: 2000,
}

describe('authenticate', () => {
  it('returns user without password when credentials match', async () => {
    const result = await authenticate(
      { email: 'nath@dio.bank', password: '123456' },
      async () => account,
    )
    expect(result.ok).toBe(true)
    if (result.ok) {
      expect(result.user.email).toBe('nath@dio.bank')
      expect(result.user).not.toHaveProperty('password')
    }
  })

  it('rejects invalid credentials', async () => {
    const badPass = await authenticate(
      { email: 'nath@dio.bank', password: 'wrong' },
      async () => account,
    )
    expect(badPass.ok).toBe(false)

    const badEmail = await authenticate(
      { email: 'other@dio.bank', password: '123456' },
      async () => account,
    )
    expect(badEmail.ok).toBe(false)
  })
})
