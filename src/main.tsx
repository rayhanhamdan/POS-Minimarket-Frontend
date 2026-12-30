import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ThemeProvider } from './app/theme/ThemeProvider'
import { initializeTheme } from './app/theme/theme-browser'
import { LayoutPreview } from './app/design-system/LayoutPreview'
import './index.css'

// Menginisialisasi tema sebelum aplikasi dirender
initializeTheme()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <LayoutPreview />
    </ThemeProvider>
  </StrictMode>,
)
