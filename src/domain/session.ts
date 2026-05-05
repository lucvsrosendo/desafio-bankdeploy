export type UserId = string

/** Conta completa (inclui senha) — vem apenas da camada de dados / demo; nunca persista a senha. */
export interface AccountUser {
  id: UserId
  email: string
  password: string
  name: string
  balance: number
}

export type PublicUser = Omit<AccountUser, 'password'>

export interface Credentials {
  email: string
  password: string
}

export type SessionSnapshot = Readonly<{
  version: 1
  login: boolean
  user: PublicUser | null
}>

export type LoginFailureReason = 'INVALID_CREDENTIALS'

export type LoginResult =
  | { ok: true; user: PublicUser }
  | { ok: false; reason: LoginFailureReason }

export type TransactionType = 'DEPOSIT' | 'WITHDRAW'

export interface Transaction {
  id: string
  type: TransactionType
  amount: number
  createdAt: string
}
