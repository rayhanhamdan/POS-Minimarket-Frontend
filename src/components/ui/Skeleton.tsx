import type { ComponentPropsWithRef } from 'react'
import { classNames } from './class-names'

export type SkeletonVariant = 'text' | 'rect' | 'circle'

export interface SkeletonProps extends Omit<ComponentPropsWithRef<'span'>, 'children'> {
  variant?: SkeletonVariant
}

// Menampilkan placeholder dekoratif selama loading
export function Skeleton({ variant = 'text', className, ...props }: SkeletonProps) {
  return (
    <span
      {...props}
      aria-hidden="true"
      className={classNames('ds-skeleton', `ds-skeleton--${variant}`, className)}
    />
  )
}
