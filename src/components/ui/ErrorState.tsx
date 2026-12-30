import { Button } from './Button'

export interface ErrorStateProps {
  title?: string
  description?: string
  retryLabel?: string
  onRetry?: () => void
  retrying?: boolean
}

// Menampilkan kesalahan dan pilihan mencoba kembali
export function ErrorState({
  title = 'Gagal memuat data',
  description = 'Terjadi kesalahan. Silakan coba kembali.',
  retryLabel = 'Coba Lagi',
  onRetry,
  retrying = false,
}: ErrorStateProps) {
  return (
    <div className="ds-error-state">
      <div role="alert">
        <h3 className="ds-state-title">{title}</h3>
        <p className="ds-state-description">{description}</p>
      </div>

      {onRetry && (
        <Button variant="outline" loading={retrying} onClick={onRetry}>
          {retryLabel}
        </Button>
      )}
    </div>
  )
}
