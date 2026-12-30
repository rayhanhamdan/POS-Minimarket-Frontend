import { useEffect, useId, useRef, useState } from 'react'
import { Button } from './Button'
import { classNames } from './class-names'

export interface DropdownItem {
  id: string
  label: string
  onSelect: () => void
  disabled?: boolean
  danger?: boolean
}

export interface DropdownProps {
  label: string
  items: DropdownItem[]
  disabled?: boolean
  className?: string
}

// Menampilkan daftar tindakan berbasis disclosure
export function Dropdown({ label, items, disabled = false, className }: DropdownProps) {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const containerRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  // Menutup dropdown ketika pengguna menekan area luar
  useEffect(() => {
    if (!open) return

    function handleOutsidePointer(event: PointerEvent) {
      if (event.target instanceof Node && !containerRef.current?.contains(event.target)) {
        setOpen(false)
      }
    }

    document.addEventListener('pointerdown', handleOutsidePointer)

    return () => {
      document.removeEventListener('pointerdown', handleOutsidePointer)
    }
  }, [open])

  return (
    <div
      ref={containerRef}
      className={classNames('ds-dropdown', className)}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          event.preventDefault()
          event.stopPropagation()
          setOpen(false)
          triggerRef.current?.focus()
        }
      }}
      onBlur={(event) => {
        const nextTarget = event.relatedTarget

        if (!(nextTarget instanceof Node) || !event.currentTarget.contains(nextTarget)) {
          setOpen(false)
        }
      }}
    >
      <Button
        ref={triggerRef}
        variant="outline"
        disabled={disabled}
        aria-expanded={open && !disabled}
        aria-controls={open && !disabled ? panelId : undefined}
        onClick={() => setOpen((current) => !current)}
      >
        {label}
        <span aria-hidden="true">▾</span>
      </Button>

      {open && !disabled && (
        <div id={panelId} className="ds-dropdown__panel">
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              disabled={item.disabled}
              className={classNames(
                'ds-dropdown__item',
                item.danger && 'ds-dropdown__item--danger',
              )}
              onClick={() => {
                setOpen(false)
                triggerRef.current?.focus()
                item.onSelect()
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
