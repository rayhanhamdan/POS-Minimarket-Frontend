import { useId } from 'react'
import { useTheme } from '../../app/theme/use-theme'
import { isThemePreference } from '../../app/theme/theme'

// Komponen pemilihan tema yang dapat digunakan kembali
export function ThemeToggle() {
  const selectId = useId()
  const { preference, setPreference } = useTheme()

  return (
    <div className="theme-toggle">
      <label className="theme-toggle__label" htmlFor={selectId}>
        Tema
      </label>

      <select
        id={selectId}
        className="theme-toggle__select"
        value={preference}
        onChange={(event) => {
          const value = event.target.value

          if (isThemePreference(value)) {
            setPreference(value)
          }
        }}
      >
        <option value="light">Light</option>
        <option value="dark">Dark</option>
        <option value="system">System</option>
      </select>
    </div>
  )
}
