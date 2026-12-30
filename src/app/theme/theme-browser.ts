import {
  DEFAULT_THEME_PREFERENCE,
  SYSTEM_THEME_QUERY,
  THEME_STORAGE_KEY,
  isThemePreference,
  resolveTheme,
} from './theme'
import type { ResolvedTheme, ThemePreference } from './theme'

// Membaca preferensi tema yang tersimpan
export function getStoredThemePreference(): ThemePreference {
  try {
    const storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY)

    return isThemePreference(storedTheme) ? storedTheme : DEFAULT_THEME_PREFERENCE
  } catch {
    return DEFAULT_THEME_PREFERENCE
  }
}

// Menyimpan preferensi tema pengguna
export function saveThemePreference(preference: ThemePreference): void {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, preference)
  } catch {
    // Tema tetap bekerja apabila penyimpanan tidak tersedia
  }
}

// Membaca preferensi Dark Mode sistem
export function getSystemPrefersDark(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia(SYSTEM_THEME_QUERY).matches
  )
}

// Menerapkan tema pada elemen HTML
export function applyResolvedTheme(theme: ResolvedTheme): void {
  document.documentElement.dataset.theme = theme
}

// Menginisialisasi tema sebelum React dirender
export function initializeTheme(): void {
  const preference = getStoredThemePreference()
  const resolvedTheme = resolveTheme(preference, getSystemPrefersDark())

  applyResolvedTheme(resolvedTheme)
}
