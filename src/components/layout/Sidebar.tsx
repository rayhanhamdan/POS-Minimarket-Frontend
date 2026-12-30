import { LayoutIcon } from './LayoutIcon'
import { SidebarItem } from './SidebarItem'
import type { NavigationItem } from './layout-types'

interface SidebarProps {
  items: NavigationItem[]
  activeItem: string
  collapsed?: boolean
  roleLabel?: string
  onNavigate: (id: string) => void
}

// Menyediakan sidebar desktop dan drawer mobile
export function Sidebar({
  items,
  activeItem,
  collapsed = false,
  roleLabel = 'Admin',
  onNavigate,
}: SidebarProps) {
  return (
    <div className={`ds-sidebar${collapsed ? ' ds-sidebar--collapsed' : ''}`}>
      <div className="ds-sidebar__brand">
        <span className="ds-layout-brand-icon">
          <LayoutIcon name="store" size={24} />
        </span>

        {!collapsed && (
          <div className="ds-sidebar__brand-text">
            <strong>POS Minimarket</strong>
            <span>Management System</span>
          </div>
        )}
      </div>

      <nav className="ds-sidebar__nav" aria-label="Navigasi utama">
        {!collapsed && <p className="ds-sidebar__group-label">Menu utama</p>}

        {items.map((item) => (
          <SidebarItem
            key={item.id}
            item={item}
            active={activeItem === item.id}
            collapsed={collapsed}
            onSelect={onNavigate}
          />
        ))}
      </nav>

      <div className="ds-sidebar__footer">
        <span className="ds-layout-user-icon">
          <LayoutIcon name="user" />
        </span>

        {!collapsed && (
          <div className="ds-sidebar__brand-text">
            <strong>{roleLabel}</strong>
            <span>Workspace</span>
          </div>
        )}
      </div>
    </div>
  )
}
