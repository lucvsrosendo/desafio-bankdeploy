import type { AccountUser } from '../domain/session'

const DEMO_ACCOUNT: AccountUser = {
  id: '1',
  email: 'nath@dio.bank',
  password: '123456',
  name: 'Nathaly Souza',
  balance: 2000,
}

/** Simula latência de rede (mesma ideia do desafio original). */
export function fetchDemoAccount(delayMs = 900): Promise<AccountUser> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ ...DEMO_ACCOUNT })
    }, delayMs)
  })
}
