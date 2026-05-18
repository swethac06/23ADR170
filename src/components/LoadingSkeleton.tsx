'use client'

import { Grid, Card, CardContent, Skeleton, Typography } from '@mui/material'
import styles from './LoadingSkeleton.module.css'

export default function LoadingSkeleton() {
  return (
    <Grid container spacing={3} className={styles.skeletonGrid}>
      {Array.from({ length: 6 }).map((_, index) => (
        <Grid key={index} item xs={12} sm={6} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6">
                <Skeleton width="60%" />
              </Typography>
              <Skeleton width="100%" height={64} />
              <Skeleton width="40%" style={{ marginTop: 16 }} />
              <Skeleton width="50%" style={{ marginTop: 12 }} />
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  )
}
