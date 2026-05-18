'use client'

import { Alert, AlertTitle, Box, Typography } from '@mui/material'
import styles from './ErrorState.module.css'

interface ErrorStateProps {
  title: string
  message: string
}

export default function ErrorState({ title, message }: ErrorStateProps) {
  return (
    <Box className={styles.errorRoot}>
      <Alert severity="error" variant="outlined" className={styles.alertBox}>
        <AlertTitle>{title}</AlertTitle>
        <Typography variant="body2">{message}</Typography>
      </Alert>
    </Box>
  )
}
