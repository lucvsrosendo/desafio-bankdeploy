import { afterEach, describe, expect, it } from 'vitest'
import type { PublicUser } from '../../domain/session'
import {
  clearLoginSession,
  loadSession,
  patchSession,
  persistLoggedInUser,
} from './sessionStorage'

const user: PublicUser = {
  id: '1',
  email: 'nath@dio.bank',
  name: 'Nathaly Souza',
  balance: 2000,
}

describe('sessionStorage helpers', () => {
  afterEach(() => {
    localStorage.clear()
  })

  it('persists login and clears session', () => {
    persistLoggedInUser(user)
    let snap = loadSession()
    expect(snap?.login).toBe(true)
    expect(snap?.user?.email).toBe('nath@dio.bank')

    clearLoginSession()
    snap = loadSession()
    expect(snap?.login).toBe(false)
    expect(snap?.user).toBeNull()
  })

  it('merges partial snapshot', () => {
    patchSession({ login: false, user: null })
    patchSession({ login: true, user })
    const snap = loadSession()
    expect(snap?.user?.name).toBe('Nathaly Souza')
  })
})
