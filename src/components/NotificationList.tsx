'use client'

import { Grid } from '@mui/material'
import { NotificationItem } from '@/types/notification'
import NotificationCard from './NotificationCard'
import EmptyState from './EmptyState'
import styles from './NotificationList.module.css'

interface NotificationListProps {
  notifications: NotificationItem[]
}

export default function NotificationList({ notifications }: NotificationListProps) {
  if (notifications.length === 0) {
    return <EmptyState title="No notifications found" description="Try changing the search query or priority filter." />
  }

  return (
    <Grid container spacing={3} className={styles.listGrid}>
      {notifications.map((notification) => (
        <Grid key={notification.id} item xs={12} sm={6} md={4}>
          <NotificationCard notification={notification} />
        </Grid>
      ))}
    </Grid>
  )
}
