'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Box,
  Button,
  Drawer,
  FormControlLabel,
  IconButton,
  Switch,
  TextField,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material'
import FilterListIcon from '@mui/icons-material/FilterList'
import styles from './FilterBar.module.css'

interface FilterBarProps {
  searchQuery: string
  onSearchChange: (value: string) => void
  showPriorityOnly: boolean
  onTogglePriority: () => void
}

export default function FilterBar({
  searchQuery,
  onSearchChange,
  showPriorityOnly,
  onTogglePriority,
}: FilterBarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))

  const filterContent = (
    <Box className={styles.filterContent}>
      <Typography variant="subtitle1" gutterBottom>
        Notification Filters
      </Typography>
      <TextField
        label="Search notifications"
        variant="outlined"
        value={searchQuery}
        onChange={(event) => onSearchChange(event.target.value)}
        fullWidth
      />
      <FormControlLabel
        control={<Switch checked={showPriorityOnly} onChange={onTogglePriority} color="primary" />}
        label="Show priority only"
      />
      <Button variant="contained" color="primary" component={Link} href="/notifications" fullWidth>
        Reset View
      </Button>
    </Box>
  )

  return (
    <Box className={styles.filterBar}>
      <Box className={styles.inlineFilters}>
        <TextField
          label="Search notifications"
          variant="outlined"
          value={searchQuery}
          size="small"
          onChange={(event) => onSearchChange(event.target.value)}
          fullWidth
        />
        <FormControlLabel
          control={<Switch checked={showPriorityOnly} onChange={onTogglePriority} color="primary" />}
          label="Priority only"
        />
      </Box>

      {isMobile ? (
        <IconButton onClick={() => setDrawerOpen(true)} color="primary" aria-label="Open filter drawer">
          <FilterListIcon />
        </IconButton>
      ) : null}

      <Drawer anchor="right" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        {filterContent}
      </Drawer>
    </Box>
  )
}
