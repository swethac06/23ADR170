'use client'

import { useState } from 'react'
import { Box, Container, Pagination, Snackbar, Alert, Paper, Typography } from '@mui/material'
import Header from './Header'
import FilterBar from './FilterBar'
import NotificationList from './NotificationList'
import LoadingSkeleton from './LoadingSkeleton'
import ErrorState from './ErrorState'
import { useNotifications } from '@/hooks/useNotifications'
import { isNotificationRead } from '@/utils/readStatus'
import styles from './NotificationsPage.module.css'

export default function NotificationsPage() {
  const {
    notifications,
    allNotifications,
    totalNotifications,
    searchQuery,
    setSearchQuery,
    showPriorityOnly,
    setShowPriorityOnly,
    page,
    setPage,
    pageCount,
    loading,
    error,
  } = useNotifications()

  const unreadCount = allNotifications.filter((item) => !isNotificationRead(String(item.id))).length

  return (
    <Container maxWidth="xl" className={styles.root}>
      <Header unreadCount={unreadCount} />

      <Box className={styles.heroSection}>
        <Typography variant="h4" component="h2" className={styles.heroTitle}>
          Modern Notification Inbox
        </Typography>
        <Typography variant="body1" color="textSecondary" className={styles.heroSubtitle}>
          Stay on top of alerts with smart filters, fast search, and a polished details experience across desktop and mobile.
        </Typography>
      </Box>

      <Paper className={styles.summaryCard} elevation={1}>
        <Typography variant="body1" gutterBottom>
          Use search, priority filter, and pagination to manage alerts across the workspace.
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Showing {notifications.length} of {totalNotifications} results.
        </Typography>
      </Paper>

      <FilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        showPriorityOnly={showPriorityOnly}
        onTogglePriority={() => setShowPriorityOnly((current) => !current)}
      />

      {loading ? (
        <LoadingSkeleton />
      ) : error ? (
        <ErrorState title="Unable to load notifications" message={error} />
      ) : (
        <>
          <NotificationList notifications={notifications} />

          <Box className={styles.paginationWrapper}>
            <Pagination
              count={pageCount}
              page={page}
              onChange={(_, value) => setPage(value)}
              color="primary"
              shape="rounded"
            />
          </Box>
        </>
      )}

      <Snackbar open={Boolean(error)} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <Alert severity="error">{error}</Alert>
      </Snackbar>
    </Container>
  )
}
