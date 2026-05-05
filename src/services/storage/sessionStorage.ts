import type { PublicUser, SessionSnapshot } from '../../domain/session'

const STORAGE_KEY = 'diobank'

const DEFAULT_SNAPSHOT: SessionSnapshot = {
  version: 1,
  login: false,
  user: null,
}

export function ensureSessionStorage(): void {
  if (localStorage.getItem(STORAGE_KEY) === null) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_SNAPSHOT))
  }
}

export function loadSession(): SessionSnapshot | null {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (raw === null) return null
  try {
    return JSON.parse(raw) as SessionSnapshot
  } catch {
    return null
  }
}

export function saveSession(snapshot: SessionSnapshot): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot))
}

export function patchSession(patch: Partial<SessionSnapshot>): void {
  const prev = loadSession()
  const base: SessionSnapshot = prev ?? DEFAULT_SNAPSHOT
  const next: SessionSnapshot = {
    ...base,
    ...patch,
    version: 1,
  }
  saveSession(next)
}

export function clearLoginSession(): void {
  patchSession({ login: false, user: null })
}

export function persistLoggedInUser(user: PublicUser): void {
  patchSession({ login: true, user })
}
