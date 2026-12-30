import type { ReactNode } from 'react'
import { AppShell } from './AppShell'
import type { NavigationItem } from './layout-types'

export const adminNavigation: NavigationItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
  { id: 'master-data', label: 'Master Data', icon: 'package' },
  { id: 'inventory', label: 'Inventori', icon: 'inventory' },
  { id: 'shifts', label: 'Shift', icon: 'clock' },
  { id: 'transactions', label: 'Transaksi', icon: 'cart' },
  { id: 'reports', label: 'Laporan', icon: 'report' },
]

interface AdminLayoutProps {
  activeItem: string
  onNavigate: (id: string) => void
  children: ReactNode
}

// Menyediakan kerangka halaman Admin
export function AdminLayout({ activeItem, onNavigate, children }: AdminLayoutProps) {
  const title = adminNavigation.find((item) => item.id === activeItem)?.label ?? 'Dashboard'

  return (
    <AppShell
      title={title}
      items={adminNavigation}
      activeItem={activeItem}
      roleLabel="Admin"
      onNavigate={onNavigate}
    >
      {children}
    </AppShell>
  )
}
