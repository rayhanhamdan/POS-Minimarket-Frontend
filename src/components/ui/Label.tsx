import type { ComponentPropsWithRef } from 'react'
import { classNames } from './class-names'

export interface LabelProps extends ComponentPropsWithRef<'label'> {
  required?: boolean
}

// Menampilkan label yang terhubung dengan kontrol
export function Label({ required = false, className, children, ...props }: LabelProps) {
  return (
    <label {...props} className={classNames('ds-label', className)}>
      {children}

      {required && (
        <span className="ds-label__required" aria-hidden="true">
          {' '}
          *
        </span>
      )}
    </label>
  )
}
