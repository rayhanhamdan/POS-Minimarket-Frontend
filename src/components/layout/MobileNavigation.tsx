import { useEffect, useRef } from 'react'
import { LayoutIcon } from './LayoutIcon'
import { Sidebar } from './Sidebar'
import type { NavigationItem } from './layout-types'

interface MobileNavigationProps {
  id: string
  open: boolean
  items: NavigationItem[]
  activeItem: string
  roleLabel?: string
  onNavigate: (id: string) => void
  onOpenChange: (open: boolean) => void
}

// Menggunakan native dialog untuk focus trapping
export function MobileNavigation({
  id,
  open,
  items,
  activeItem,
  roleLabel,
  onNavigate,
  onOpenChange,
}: MobileNavigationProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current

    if (!dialog) return

    if (open && !dialog.open) {
      dialog.showModal()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      id={id}
      className="ds-mobile-navigation"
      aria-label="Navigasi mobile"
      onCancel={(event) => {
        event.preventDefault()
        onOpenChange(false)
      }}
      onClose={() => {
        if (!dialogRef.current?.open) {
          onOpenChange(false)
        }
      }}
    >
      <div className="ds-mobile-navigation__toolbar">
        <span>Navigasi</span>

        <button
          type="button"
          className="ds-layout-icon-button"
          aria-label="Tutup navigasi"
          onClick={() => onOpenChange(false)}
        >
          <LayoutIcon name="close" />
        </button>
      </div>

      <Sidebar
        items={items}
        activeItem={activeItem}
        roleLabel={roleLabel}
        onNavigate={(item) => {
          onNavigate(item)
          onOpenChange(false)
        }}
      />
    </dialog>
  )
}
