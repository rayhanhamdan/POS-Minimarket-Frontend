import { createContext } from 'react'
import type { ResolvedTheme, ThemePreference } from './theme'

// Menentukan kontrak data Theme Context
export interface ThemeContextValue {
  preference: ThemePreference
  resolvedTheme: ResolvedTheme
  setPreference: (preference: ThemePreference) => void
}

// Membuat context untuk seluruh aplikasi
export const ThemeContext = createContext<ThemeContextValue | undefined>(undefined)
