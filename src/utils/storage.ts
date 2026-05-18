export function loadSessionCache<T>(key: string): T | null {
  if (typeof window === 'undefined') {
    return null
  }

  try {
    const raw = window.sessionStorage.getItem(key)
    if (!raw) {
      return null
    }
    return JSON.parse(raw) as T
  } catch (error) {
    console.warn('[Storage] Failed to read cache', error)
    return null
  }
}

export function saveSessionCache<T>(key: string, value: T): void {
  if (typeof window === 'undefined') {
    return
  }

  try {
    window.sessionStorage.setItem(key, JSON.stringify(value))
  } catch (error) {
    console.warn('[Storage] Failed to save cache', error)
  }
}
