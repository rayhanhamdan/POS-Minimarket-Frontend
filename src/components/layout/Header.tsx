import type { ReactNode } from 'react'
import { ThemeToggle } from '../ui/ThemeToggle'
import { LayoutIcon } from './LayoutIcon'

interface HeaderProps {
  title: string
  collapsed?: boolean
  mobileOpen?: boolean
  onToggleSidebar?: () => void
  onOpenMobile?: () => void
  mobileNavigationId?: string
  actions?: ReactNode
}

// Menyediakan header dan kontrol navigasi
export function Header({
  title,
  collapsed = false,
  mobileOpen = false,
  onToggleSidebar,
  onOpenMobile,
  mobileNavigationId,
  actions,
}: HeaderProps) {
  return (
    <header className="ds-layout-header">
      <div className="ds-layout-header__leading">
        {onToggleSidebar && (
          <button
            type="button"
            className="ds-layout-icon-button ds-desktop-sidebar-toggle"
            aria-label={collapsed ? 'Perluas sidebar' : 'Ciutkan sidebar'}
            aria-expanded={!collapsed}
            onClick={onToggleSidebar}
          >
            <LayoutIcon name={collapsed ? 'expand' : 'collapse'} />
          </button>
        )}

        {onOpenMobile && (
          <button
            type="button"
            className="ds-layout-icon-button ds-mobile-nav-toggle"
            aria-label="Buka navigasi"
            aria-expanded={mobileOpen}
            aria-controls={mobileNavigationId}
            onClick={onOpenMobile}
          >
            <LayoutIcon name="menu" />
          </button>
        )}

        <span className="ds-layout-header__title">{title}</span>
      </div>

      <div className="ds-layout-header__actions">
        {actions}
        <ThemeToggle />
      </div>
    </header>
  )
}
