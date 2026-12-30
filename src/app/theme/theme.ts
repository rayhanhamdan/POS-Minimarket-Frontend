// Menentukan pilihan tema pengguna
export type ThemePreference = 'light' | 'dark' | 'system'

// Menentukan tema yang diterapkan pada tampilan
export type ResolvedTheme = 'light' | 'dark'

// Konfigurasi dasar sistem tema
export const DEFAULT_THEME_PREFERENCE: ThemePreference = 'system'
export const THEME_STORAGE_KEY = 'pos-minimarket.theme'
export const SYSTEM_THEME_QUERY = '(prefers-color-scheme: dark)'

// Memvalidasi nilai preferensi tema
export function isThemePreference(value: unknown): value is ThemePreference {
  return value === 'light' || value === 'dark' || value === 'system'
}

// Menentukan tema berdasarkan preferensi pengguna dan sistem
export function resolveTheme(
  preference: ThemePreference,
  systemPrefersDark: boolean,
): ResolvedTheme {
  if (preference === 'system') {
    return systemPrefersDark ? 'dark' : 'light'
  }

  return preference
}
