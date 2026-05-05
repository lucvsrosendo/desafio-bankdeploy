import type {
  AccountUser,
  Credentials,
  LoginResult,
  PublicUser,
} from '../../domain/session'

function toPublicUser(user: AccountUser): PublicUser {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    balance: user.balance,
  }
}

export async function authenticate(
  credentials: Credentials,
  getAccount: () => Promise<AccountUser>,
): Promise<LoginResult> {
  const account = await getAccount()

  const ok =
    credentials.email === account.email &&
    credentials.password === account.password

  if (!ok) {
    return { ok: false, reason: 'INVALID_CREDENTIALS' }
  }

  return { ok: true, user: toPublicUser(account) }
}
