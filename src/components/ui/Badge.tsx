import type { ComponentPropsWithRef } from 'react'
import { classNames } from './class-names'

export type BadgeVariant = 'neutral' | 'primary' | 'success' | 'warning' | 'error' | 'info'

export interface BadgeProps extends ComponentPropsWithRef<'span'> {
  variant?: BadgeVariant
}

// Menampilkan label status dengan semantic color
export function Badge({ variant = 'neutral', className, children, ...props }: BadgeProps) {
  return (
    <span {...props} className={classNames('ds-badge', `ds-badge--${variant}`, className)}>
      {children}
    </span>
  )
}
