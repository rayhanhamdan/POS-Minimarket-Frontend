import type { ComponentPropsWithRef } from 'react'
import { classNames } from './class-names'

export type SpinnerSize = 'sm' | 'md' | 'lg'

export interface SpinnerProps extends Omit<ComponentPropsWithRef<'span'>, 'children'> {
  size?: SpinnerSize
  label?: string
  decorative?: boolean
}

// Menampilkan indikator loading
export function Spinner({
  size = 'md',
  label = 'Memuat',
  decorative = false,
  className,
  ...props
}: SpinnerProps) {
  return (
    <span
      {...props}
      className={classNames('ds-spinner', `ds-spinner--${size}`, className)}
      role={decorative ? undefined : 'status'}
      aria-hidden={decorative || undefined}
    >
      <span className="ds-spinner__indicator" aria-hidden="true" />

      {!decorative && <span className="sr-only">{label}</span>}
    </span>
  )
}
