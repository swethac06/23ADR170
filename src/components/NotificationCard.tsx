'use client'

import Link from 'next/link'
import { Button, Card, CardActions, CardContent, CardHeader, Chip, Typography, Box } from '@mui/material'
import { useMemo } from 'react'
import { NotificationItem } from '@/types/notification'
import { formatTimestamp } from '@/utils/date'
import { isNotificationRead } from '@/utils/readStatus'
import styles from './NotificationCard.module.css'

const getTypeColor = (type?: string) => {
  switch (type?.toLowerCase()) {
    case 'placement':
      return 'primary'
    case 'result':
      return 'success'
    case 'event':
      return 'warning'
    default:
      return 'default'
  }
}

interface NotificationCardProps {
  notification: NotificationItem
}

export default function NotificationCard({ notification }: NotificationCardProps) {
  const isRead = useMemo(() => isNotificationRead(String(notification.id)), [notification.id])
  const previewText = notification.message?.toString().slice(0, 120) ?? ''
  const typeLabel = notification.type?.toString() ?? 'General'
  const typeColor = getTypeColor(typeLabel)

  return (
    <Card className={isRead ? styles.cardRead : styles.cardUnread} variant="outlined">
      <CardHeader
        title={notification.title ?? 'Untitled notification'}
        subheader={formatTimestamp(notification.timestamp ?? '')}
        titleTypographyProps={{ variant: 'h6' }}
        action={
          <Chip label={typeLabel.toUpperCase()} color={typeColor} size="small" />
        }
      />

      <CardContent>
        <Typography variant="body2" color="text.secondary" className={styles.previewText}>
          {previewText}
          {notification.message?.toString().length > 120 ? '…' : ''}
        </Typography>

        <Box className={styles.badgeRow}>
          <Chip label={notification.priority ? 'Priority' : 'Standard'} color={notification.priority ? 'secondary' : 'default'} size="small" />
          <Chip label={isRead ? 'Read' : 'Unread'} variant={isRead ? 'outlined' : 'filled'} size="small" />
        </Box>
      </CardContent>

      <CardActions>
        <Button component={Link} href={`/notifications/${notification.id}`} size="small" variant="contained" color="primary">
          View Details
        </Button>
      </CardActions>
    </Card>
  )
}
