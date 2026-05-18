'use client'

import { Box, AppBar, Toolbar, Typography, Tooltip, IconButton, Switch, FormControlLabel, Chip } from '@mui/material'
import Brightness4Icon from '@mui/icons-material/Brightness4'
import Brightness7Icon from '@mui/icons-material/Brightness7'
import NotificationsActiveIcon from '@mui/icons-material/NotificationsActive'
import { useThemeMode } from '@/context/ThemeContext'
import styles from './Header.module.css'

interface HeaderProps {
  unreadCount: number
}

export default function Header({ unreadCount }: HeaderProps) {
  const { mode, toggleTheme } = useThemeMode()

  return (
    <AppBar position="sticky" color="inherit" elevation={0} className={styles.headerBar}>
      <Toolbar className={styles.toolbar}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: 2,
                background: 'linear-gradient(135deg, #6366f1 0%, #3b82f6 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontWeight: 700,
                fontSize: '1.2rem',
              }}
            >
              ⓘ
            </Box>
            <Box>
              <Typography component="h1" variant="h5" sx={{ fontWeight: 700, m: 0 }}>
                Notification Inbox
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>
                Manage & track alerts
              </Typography>
            </Box>
          </Box>
          {unreadCount > 0 && (
            <Chip
              icon={<NotificationsActiveIcon sx={{ color: 'white !important' }} />}
              label={`${unreadCount} Unread`}
              sx={{
                background: 'linear-gradient(135deg, #ec4899 0%, #f472b6 100%)',
                color: 'white',
                fontWeight: 600,
                ml: 2,
              }}
            />
          )}
        </Box>

        <Box className={styles.controls} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Tooltip title={`Switch to ${mode === 'dark' ? 'light' : 'dark'} mode`}>
            <IconButton onClick={toggleTheme} color="inherit" sx={{ fontSize: 24 }}>
              {mode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
            </IconButton>
          </Tooltip>
          <FormControlLabel
            control={<Switch checked={mode === 'dark'} onChange={toggleTheme} color="primary" size="small" />}
            label={<Typography variant="caption">{mode === 'dark' ? 'Dark' : 'Light'}</Typography>}
            sx={{ m: 0 }}
          />
        </Box>
      </Toolbar>
    </AppBar>
  )
}
