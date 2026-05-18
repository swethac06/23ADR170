'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button, Box, Card, CardContent, Chip, Typography, Stack } from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import { fetchNotificationById } from '@/services/notificationService'
import { NotificationItem } from '@/types/notification'
import { formatFullTimestamp } from '@/utils/date'
import { isNotificationRead, markNotificationAsRead } from '@/utils/readStatus'
import LoadingSkeleton from './LoadingSkeleton'
import ErrorState from './ErrorState'
import styles from './NotificationDetailsPage.module.css'

interface NotificationDetailsPageProps {
  id: string
}

export default function NotificationDetailsPage({ id }: NotificationDetailsPageProps) {
  const [notification, setNotification] = useState<NotificationItem | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const router = useRouter()

  useEffect(() => {
    const controller = new AbortController()

    async function loadDetails() {
      try {
        setLoading(true)
        const details = await fetchNotificationById(id, controller.signal)
        if (!details) {
          throw new Error('Notification details were not found.')
        }
        setNotification(details)
        markNotificationAsRead(id)
      } catch (fetchError) {
        if (fetchError instanceof Error) {
          setError(fetchError.message)
        } else {
          setError('Failed to load notification details.')
        }
      } finally {
        setLoading(false)
      }
    }

    loadDetails()
    return () => controller.abort()
  }, [id])

  if (loading) {
    return <LoadingSkeleton />
  }

  if (error) {
    return <ErrorState title="Unable to load details" message={error} />
  }

  if (!notification) {
    return <ErrorState title="Missing notification" message="No details are available for this item." />
  }

  const readStatus = isNotificationRead(id)

  return (
    <Box className={styles.detailsRoot}>
      <Box className={styles.detailsHeader}>
        <Button startIcon={<ArrowBackIcon />} onClick={() => router.back()} variant="outlined">
          Back
        </Button>
        <Typography variant="h4" component="h2">
          Notification details
        </Typography>
      </Box>

      <Card className={styles.detailsCard}>
        <CardContent>
          <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems="flex-start" gap={2}>
            <Box>
              <Typography variant="h5" gutterBottom>
                {notification.title}
              </Typography>
              <Stack direction="row" spacing={1} className={styles.statusChips}>
                <Chip label={notification.type?.toString().toUpperCase()} size="small" color="primary" />
                <Chip label={notification.priority ? 'Priority' : 'Standard'} color={notification.priority ? 'secondary' : 'default'} size="small" />
                <Chip label={readStatus ? 'Read' : 'Unread'} variant={readStatus ? 'outlined' : 'filled'} size="small" />
              </Stack>
            </Box>
          </Stack>

          <Typography variant="body2" color="text.secondary" className={styles.timestamp}>
            {formatFullTimestamp(notification.timestamp ?? '')}
          </Typography>

          <Box className={styles.messageBox}>
            <Typography variant="subtitle1" gutterBottom>
              Message
            </Typography>
            <Typography variant="body1" color="text.primary">
              {notification.message}
            </Typography>
          </Box>

          <Box className={styles.metaBox}>
            <Typography variant="subtitle2" className={styles.sectionTitle}>
              Metadata
            </Typography>
            <pre>{JSON.stringify(notification, null, 2)}</pre>
          </Box>
        </CardContent>
      </Card>
    </Box>
  )
}
