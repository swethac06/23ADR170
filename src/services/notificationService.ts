import { NotificationItem } from '@/types/notification'

const API_URL = process.env.NEXT_PUBLIC_NOTIFICATION_URL ?? 'http://4.224.186.213/evaluation-service/notifications'
const AUTH_TOKEN = process.env.NEXT_PUBLIC_NOTIFICATION_TOKEN

async function fetchWithRetry(url: string, options: RequestInit, retries = 1): Promise<Response> {
  try {
    return await fetch(url, options)
  } catch (error) {
    if (retries > 0) {
      console.warn('[NotificationService] Retry fetching due to network issue', error)
      return fetchWithRetry(url, options, retries - 1)
    }
    throw error
  }
}

export async function fetchNotifications(signal?: AbortSignal): Promise<NotificationItem[]> {
  console.log('[NotificationService] Fetching notifications from', API_URL)

  if (!AUTH_TOKEN) {
    throw new Error('Missing NEXT_PUBLIC_NOTIFICATION_TOKEN in environment variables.')
  }

  const response = await fetchWithRetry(API_URL, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${AUTH_TOKEN}`,
    },
    signal,
  })

  console.log('[NotificationService] Response status', response.status)

  if (response.status === 401 || response.status === 403) {
    throw new Error('Unauthorized access: invalid or expired bearer token.')
  }

  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(`Notification API error: ${response.status} ${errorText || response.statusText}`)
  }

  const result = await response.json()
  console.log('[NotificationService] Payload received', result)

  const items: NotificationItem[] = Array.isArray(result)
    ? result
    : Array.isArray(result.notifications)
    ? result.notifications
    : []

  return items
}

export async function fetchNotificationById(id: string, signal?: AbortSignal): Promise<NotificationItem | null> {
  const notifications = await fetchNotifications(signal)
  return notifications.find((item) => String(item.id) === String(id)) ?? null
}
