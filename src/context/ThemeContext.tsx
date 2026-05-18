'use client'

import { createContext, useContext, useMemo, useState } from 'react'
import { CssBaseline, ThemeProvider } from '@mui/material'
import type { PaletteMode } from '@mui/material'
import { getTheme } from '@/styles/muiTheme'

interface ThemeContextProps {
  mode: PaletteMode
  toggleTheme: () => void
}

const ThemeModeContext = createContext<ThemeContextProps | undefined>(undefined)

export function ThemeModeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<PaletteMode>('light')
  const theme = useMemo(() => getTheme(mode), [mode])

  const toggleTheme = () => {
    setMode((currentMode) => (currentMode === 'light' ? 'dark' : 'light'))
  }

  return (
    <ThemeModeContext.Provider value={{ mode, toggleTheme }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemeModeContext.Provider>
  )
}

export function useThemeMode() {
  const context = useContext(ThemeModeContext)
  if (!context) {
    throw new Error('useThemeMode must be used within ThemeModeProvider')
  }
  return context
}
