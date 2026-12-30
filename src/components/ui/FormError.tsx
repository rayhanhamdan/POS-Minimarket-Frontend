import type { ComponentPropsWithRef } from 'react'
import { classNames } from './class-names'

export interface FormErrorProps extends ComponentPropsWithRef<'p'> {
  id: string
  announce?: boolean
}

// Menampilkan pesan kesalahan yang terhubung dengan input
export function FormError({ id, announce = false, className, children, ...props }: FormErrorProps) {
  if (children === null || children === undefined || children === '') {
    return null
  }

  return (
    <p
      {...props}
      id={id}
      role={announce ? 'alert' : undefined}
      className={classNames('ds-form-error', className)}
    >
      {children}
    </p>
  )
}
