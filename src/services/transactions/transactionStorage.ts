import type { Transaction, UserId } from '../../domain/session'

const TX_KEY = 'diobank_transactions_v1'

type TxStore = Record<UserId, Transaction[]>

function readStore(): TxStore {
  const raw = localStorage.getItem(TX_KEY)
  if (raw === null) return {}
  try {
    return JSON.parse(raw) as TxStore
  } catch {
    return {}
  }
}

function writeStore(store: TxStore): void {
  localStorage.setItem(TX_KEY, JSON.stringify(store))
}

export function listTransactions(userId: UserId): Transaction[] {
  const store = readStore()
  return store[userId] ?? []
}

export function appendTransaction(
  userId: UserId,
  partial: Omit<Transaction, 'id' | 'createdAt'>,
): Transaction[] {
  const store = readStore()
  const list = store[userId] ?? []
  const tx: Transaction = {
    ...partial,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  }
  const next = [...list, tx]
  writeStore({ ...store, [userId]: next })
  return next
}
