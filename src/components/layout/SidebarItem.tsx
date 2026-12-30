import { LayoutIcon } from './LayoutIcon'
import type { NavigationItem } from './layout-types'

interface SidebarItemProps {
  item: NavigationItem
  active?: boolean
  collapsed?: boolean
  onSelect: (id: string) => void
}

// Menampilkan item navigasi yang dapat diakses keyboard
export function SidebarItem({
  item,
  active = false,
  collapsed = false,
  onSelect,
}: SidebarItemProps) {
  return (
    <button
      type="button"
      className={`ds-sidebar-item${active ? ' ds-sidebar-item--active' : ''}`}
      aria-current={active ? 'page' : undefined}
      aria-label={item.label}
      title={collapsed ? item.label : undefined}
      onClick={() => onSelect(item.id)}
    >
      <LayoutIcon name={item.icon} />
      {!collapsed && <span>{item.label}</span>}
    </button>
  )
}
