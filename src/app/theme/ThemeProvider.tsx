import { useEffect, useLayoutEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { ThemeContext } from './theme-context'
import { SYSTEM_THEME_QUERY, resolveTheme } from './theme'
import type { ThemePreference } from './theme'
import {
  applyResolvedTheme,
  getStoredThemePreference,
  getSystemPrefersDark,
  saveThemePreference,
} from './theme-browser'

interface ThemeProviderProps {
  children: ReactNode
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  // Membaca tema tersimpan dan preferensi sistem
  const [preference, setPreference] = useState<ThemePreference>(getStoredThemePreference)

  const [systemPrefersDark, setSystemPrefersDark] = useState(getSystemPrefersDark)

  const resolvedTheme = resolveTheme(preference, systemPrefersDark)

  // Mendengarkan perubahan tema sistem
  useEffect(() => {
    if (typeof window.matchMedia !== 'function') {
      return
    }

    const mediaQuery = window.matchMedia(SYSTEM_THEME_QUERY)

    function handleSystemThemeChange(event: MediaQueryListEvent) {
      setSystemPrefersDark(event.matches)
    }

    mediaQuery.addEventListener('change', handleSystemThemeChange)
    setSystemPrefersDark(mediaQuery.matches)

    return () => {
      mediaQuery.removeEventListener('change', handleSystemThemeChange)
    }
  }, [])

  // Menerapkan tema sebelum browser menggambar ulang
  useLayoutEffect(() => {
    applyResolvedTheme(resolvedTheme)
  }, [resolvedTheme])

  // Menyimpan pilihan tema pengguna
  useEffect(() => {
    saveThemePreference(preference)
  }, [preference])

  // Menyediakan data tema untuk seluruh komponen
  const contextValue = useMemo(
    () => ({
      preference,
      resolvedTheme,
      setPreference,
    }),
    [preference, resolvedTheme],
  )

  return <ThemeContext.Provider value={contextValue}>{children}</ThemeContext.Provider>
}
