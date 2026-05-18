'use client'

import { Box, Typography, Button } from '@mui/material'
import styles from './EmptyState.module.css'
import Link from 'next/link'

interface EmptyStateProps {
  title: string
  description: string
}

export default function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <Box className={styles.emptyRoot}>
      <Typography variant="h5" gutterBottom>
        {title}
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph>
        {description}
      </Typography>
      <Button component={Link} href="/notifications" variant="outlined" color="primary">
        Refresh notifications
      </Button>
    </Box>
  )
}
