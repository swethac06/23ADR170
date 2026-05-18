const STORAGE_KEY = 'notification_read_ids'

export function getReadNotificationIds(): string[] {
  if (typeof window === 'undefined') {
    return []
  }

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : []
  } catch (error) {
    console.warn('[ReadStatus] Unable to read stored ids', error)
    return []
  }
}

export function isNotificationRead(id: string): boolean {
  const ids = getReadNotificationIds()
  return ids.includes(id)
}

export function markNotificationAsRead(id: string): void {
  if (typeof window === 'undefined') {
    return
  }

  const ids = new Set(getReadNotificationIds())
  ids.add(id)

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(ids)))
  } catch (error) {
    console.warn('[ReadStatus] Failed to write read state', error)
  }
}
