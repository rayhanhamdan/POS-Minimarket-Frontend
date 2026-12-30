import { useContext } from 'react'
import { ThemeContext } from './theme-context'

// Mengakses sistem tema dari komponen React
export function useTheme() {
  const context = useContext(ThemeContext)

  if (context === undefined) {
    throw new Error('useTheme harus digunakan di dalam ThemeProvider.')
  }

  return context
}
