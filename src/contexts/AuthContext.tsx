import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { fetchDemoAccount } from '../api/account'
import type {
  Credentials,
  LoginResult,
  PublicUser,
  Transaction,
} from '../domain/session'
import { authenticate } from '../services/auth/login'
import {
  clearLoginSession,
  loadSession,
  persistLoggedInUser,
  saveSession,
} from '../services/storage/sessionStorage'
import {
  appendTransaction,
  listTransactions,
} from '../services/transactions/transactionStorage'

function readInitialUser(): { isLoggedIn: boolean; user: PublicUser | null } {
  const snap = loadSession()
  if (!snap?.login || !snap.user) {
    return { isLoggedIn: false, user: null }
  }
  return { isLoggedIn: true, user: snap.user }
}

type AuthContextValue = {
  isLoggedIn: boolean
  user: PublicUser | null
  transactions: Transaction[]
  login: (credentials: Credentials) => Promise<LoginResult>
  logout: () => void
  deposit: (amount: number) => void
  withdraw: (amount: number) => void
  refreshTransactions: () => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const initial = readInitialUser()
  const [isLoggedIn, setIsLoggedIn] = useState(initial.isLoggedIn)
  const [user, setUser] = useState<PublicUser | null>(initial.user)
  const [transactions, setTransactions] = useState<Transaction[]>(() =>
    initial.user ? listTransactions(initial.user.id) : [],
  )

  const refreshTransactions = useCallback(() => {
    if (!user) {
      setTransactions([])
      return
    }
    setTransactions(listTransactions(user.id))
  }, [user])

  const login = useCallback(async (credentials: Credentials) => {
    const result = await authenticate(credentials, fetchDemoAccount)
    if (result.ok) {
      setUser(result.user)
      setIsLoggedIn(true)
      persistLoggedInUser(result.user)
      setTransactions(listTransactions(result.user.id))
    }
    return result
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    setIsLoggedIn(false)
    setTransactions([])
    clearLoginSession()
  }, [])

  const persistUser = useCallback((next: PublicUser) => {
    setUser(next)
    const snap = loadSession()
    if (snap) {
      saveSession({ ...snap, login: true, user: next })
    } else {
      persistLoggedInUser(next)
    }
  }, [])

  const deposit = useCallback(
    (amount: number) => {
      if (!user || amount <= 0) return
      const nextUser: PublicUser = {
        ...user,
        balance: user.balance + amount,
      }
      persistUser(nextUser)
      const txs = appendTransaction(user.id, { type: 'DEPOSIT', amount })
      setTransactions(txs)
    },
    [user, persistUser],
  )

  const withdraw = useCallback(
    (amount: number) => {
      if (!user || amount <= 0 || amount > user.balance) return
      const nextUser: PublicUser = {
        ...user,
        balance: user.balance - amount,
      }
      persistUser(nextUser)
      const txs = appendTransaction(user.id, { type: 'WITHDRAW', amount })
      setTransactions(txs)
    },
    [user, persistUser],
  )

  const value = useMemo(
    () => ({
      isLoggedIn,
      user,
      transactions,
      login,
      logout,
      deposit,
      withdraw,
      refreshTransactions,
    }),
    [
      isLoggedIn,
      user,
      transactions,
      login,
      logout,
      deposit,
      withdraw,
      refreshTransactions,
    ],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth deve ser usado dentro de AuthProvider')
  }
  return ctx
}
