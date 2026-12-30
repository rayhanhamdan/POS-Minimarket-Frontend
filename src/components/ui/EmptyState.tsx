import { Button } from './Button'

export interface EmptyStateProps {
  title?: string
  description?: string
  actionLabel?: string
  onAction?: () => void
}

// Menampilkan kondisi ketika data tidak tersedia
export function EmptyState({
  title = 'Tidak ada data',
  description = 'Belum ada data yang dapat ditampilkan.',
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="ds-empty-state">
      <div role="status">
        <h3 className="ds-state-title">{title}</h3>
        <p className="ds-state-description">{description}</p>
      </div>

      {actionLabel && onAction && (
        <Button variant="outline" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  )
}
