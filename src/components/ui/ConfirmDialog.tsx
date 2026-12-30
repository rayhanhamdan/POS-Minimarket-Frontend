import { Button } from './Button'
import { Dialog } from './Dialog'

export interface ConfirmDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onConfirm: () => void
  title: string
  description: string
  confirmLabel?: string
  cancelLabel?: string
  danger?: boolean
  loading?: boolean
}

// Menampilkan konfirmasi sebelum tindakan dijalankan
export function ConfirmDialog({
  open,
  onOpenChange,
  onConfirm,
  title,
  description,
  confirmLabel = 'Konfirmasi',
  cancelLabel = 'Batal',
  danger = false,
  loading = false,
}: ConfirmDialogProps) {
  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!loading) {
          onOpenChange(nextOpen)
        }
      }}
      title={title}
      description={description}
      className="ds-confirm-dialog"
      dismissible={!loading}
      dismissOnBackdrop={false}
      footer={
        <>
          <Button
            variant="outline"
            disabled={loading}
            data-dialog-initial-focus
            onClick={() => onOpenChange(false)}
          >
            {cancelLabel}
          </Button>

          <Button variant={danger ? 'danger' : 'primary'} loading={loading} onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </>
      }
    />
  )
}
