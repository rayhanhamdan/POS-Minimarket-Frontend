import { useEffect, useState } from 'react'
import { Button } from './Button'
import { classNames } from './class-names'

export type ToastVariant = 'success' | 'warning' | 'error' | 'info'

export interface ToastProps {
  title: string
  message?: string
  variant?: ToastVariant
  durationMs?: number | null
  onDismiss: () => void
  className?: string
}

// Menentukan durasi notifikasi berdasarkan tingkat kepentingan
const defaultDurations: Record<ToastVariant, number | null> = {
  success: 3000,
  info: 4000,
  warning: 5000,
  error: null,
}

// Menampilkan notifikasi dengan auto dismissal
export function Toast({
  title,
  message,
  variant = 'info',
  durationMs,
  onDismiss,
  className,
}: ToastProps) {
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)

  const duration = durationMs === undefined ? defaultDurations[variant] : durationMs

  // Menunda penutupan ketika notifikasi sedang diakses
  useEffect(() => {
    if (duration === null || hovered || focused) return

    const timeout = window.setTimeout(onDismiss, duration)

    return () => window.clearTimeout(timeout)
  }, [duration, hovered, focused, onDismiss])

  return (
    <div
      className={classNames('ds-toast', `ds-toast--${variant}`, className)}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setFocused(false)
        }
      }}
    >
      <div role={variant === 'error' ? 'alert' : 'status'}>
        <p className="ds-toast__title">{title}</p>

        {message && <p className="ds-toast__message">{message}</p>}
      </div>

      <Button variant="ghost" size="sm" aria-label="Tutup notifikasi" onClick={onDismiss}>
        <span aria-hidden="true">×</span>
      </Button>
    </div>
  )
}
