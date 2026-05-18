export type NotificationType = 'placement' | 'result' | 'event' | string

export interface NotificationItem {
  id: string
  title: string
  message: string
  timestamp: string
  type: NotificationType
  priority?: boolean
  [key: string]: unknown
}
