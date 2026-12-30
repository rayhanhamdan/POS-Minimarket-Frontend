import { useId, useLayoutEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { Button } from './Button'
import { classNames } from './class-names'

export interface DialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description?: string
  children?: ReactNode
  footer?: ReactNode
  dismissible?: boolean
  dismissOnBackdrop?: boolean
  className?: string
}

// Menampilkan modal menggunakan native HTML dialog
export function Dialog({
  open,
  onOpenChange,
  title,
  description,
  children,
  footer,
  dismissible = true,
  dismissOnBackdrop = true,
  className,
}: DialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const descriptionId = useId()

  // Menyinkronkan modal dengan controlled state
  useLayoutEffect(() => {
    const dialog = dialogRef.current

    if (!dialog) return

    if (open && !dialog.open) {
      dialog.showModal()

      const initialFocus = dialog.querySelector<HTMLElement>('[data-dialog-initial-focus]')

      initialFocus?.focus()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      className={classNames('ds-dialog', className)}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      aria-modal="true"
      onCancel={(event) => {
        event.preventDefault()

        if (dismissible) {
          onOpenChange(false)
        }
      }}
      onClose={(event) => {
        if (open && !event.currentTarget.open) {
          onOpenChange(false)
        }
      }}
      onClick={(event) => {
        if (!dismissible || !dismissOnBackdrop || event.target !== event.currentTarget) {
          return
        }

        const bounds = event.currentTarget.getBoundingClientRect()

        const outside =
          event.clientX < bounds.left ||
          event.clientX > bounds.right ||
          event.clientY < bounds.top ||
          event.clientY > bounds.bottom

        if (outside) {
          onOpenChange(false)
        }
      }}
    >
      <header className="ds-dialog__header">
        <div>
          <h2 id={titleId}>{title}</h2>

          {description && (
            <p id={descriptionId} className="ds-dialog__description">
              {description}
            </p>
          )}
        </div>

        <Button
          variant="ghost"
          size="sm"
          aria-label="Tutup dialog"
          disabled={!dismissible}
          onClick={() => onOpenChange(false)}
        >
          <span aria-hidden="true">×</span>
        </Button>
      </header>

      {children && <div className="ds-dialog__body">{children}</div>}

      {footer && <footer className="ds-dialog__footer">{footer}</footer>}
    </dialog>
  )
}
