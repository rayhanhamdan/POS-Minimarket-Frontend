import type { ComponentPropsWithRef } from 'react'
import { classNames } from './class-names'

export interface SeparatorProps extends Omit<ComponentPropsWithRef<'div'>, 'children'> {
  orientation?: 'horizontal' | 'vertical'
  decorative?: boolean
}

// Memisahkan kelompok konten
export function Separator({
  orientation = 'horizontal',
  decorative = true,
  className,
  ...props
}: SeparatorProps) {
  return (
    <div
      {...props}
      className={classNames('ds-separator', `ds-separator--${orientation}`, className)}
      role={decorative ? undefined : 'separator'}
      aria-orientation={decorative ? undefined : orientation}
      aria-hidden={decorative || undefined}
    />
  )
}
