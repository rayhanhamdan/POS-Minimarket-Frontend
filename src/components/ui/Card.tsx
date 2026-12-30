import type { ComponentPropsWithRef } from 'react'
import { classNames } from './class-names'

export type CardVariant = 'default' | 'outlined' | 'muted'
export type CardPadding = 'none' | 'compact' | 'standard'

export interface CardProps extends ComponentPropsWithRef<'div'> {
  variant?: CardVariant
  padding?: CardPadding
}

// Menampilkan container dengan surface dan radius standar
export function Card({
  variant = 'default',
  padding = 'standard',
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      {...props}
      className={classNames(
        'ds-card',
        `ds-card--${variant}`,
        `ds-card--padding-${padding}`,
        className,
      )}
    >
      {children}
    </div>
  )
}
