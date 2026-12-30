import { useEffect, useId, useState } from 'react'
import type { ReactNode } from 'react'
import { Header } from './Header'
import { Sidebar } from './Sidebar'
import { MobileNavigation } from './MobileNavigation'
import { PageContainer } from './PageContainer'
import type { NavigationItem } from './layout-types'

interface AppShellProps {
  title: string
  items: NavigationItem[]
  activeItem: string
  roleLabel?: string
  onNavigate: (id: string) => void
  children: ReactNode
  headerActions?: ReactNode
}

// Menggabungkan sidebar, header, dan konten aplikasi
export function AppShell({
  title,
  items,
  activeItem,
  roleLabel,
  onNavigate,
  children,
  headerActions,
}: AppShellProps) {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const contentId = useId()
  const mobileNavigationId = useId()

  // Menutup drawer saat kembali ke ukuran desktop
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)')

    const handleResize = () => {
      if (desktop.matches) setMobileOpen(false)
    }

    desktop.addEventListener('change', handleResize)

    return () => {
      desktop.removeEventListener('change', handleResize)
    }
  }, [])

  return (
    <div className="ds-app-shell" data-sidebar-collapsed={String(collapsed)}>
      <a
        className="ds-layout-skip-link"
        href={`#${contentId}`}
        onClick={(event) => {
          event.preventDefault()
          document.getElementById(contentId)?.focus()
        }}
      >
        Lewati ke konten utama
      </a>

      <aside className="ds-app-shell__sidebar">
        <Sidebar
          items={items}
          activeItem={activeItem}
          collapsed={collapsed}
          roleLabel={roleLabel}
          onNavigate={onNavigate}
        />
      </aside>

      <div className="ds-app-shell__body">
        <Header
          title={title}
          collapsed={collapsed}
          mobileOpen={mobileOpen}
          onToggleSidebar={() => setCollapsed((value) => !value)}
          onOpenMobile={() => setMobileOpen(true)}
          mobileNavigationId={mobileNavigationId}
          actions={headerActions}
        />

        <main id={contentId} className="ds-app-shell__main" tabIndex={-1}>
          <PageContainer>{children}</PageContainer>
        </main>
      </div>

      <MobileNavigation
        id={mobileNavigationId}
        open={mobileOpen}
        items={items}
        activeItem={activeItem}
        roleLabel={roleLabel}
        onNavigate={onNavigate}
        onOpenChange={setMobileOpen}
      />
    </div>
  )
}
