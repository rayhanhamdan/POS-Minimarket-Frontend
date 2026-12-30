import type { ComponentPropsWithRef } from 'react'
import type { InputSize } from './Input'
import { classNames } from './class-names'

export interface SelectProps extends ComponentPropsWithRef<'select'> {
  controlSize?: InputSize
  invalid?: boolean
}

// Menampilkan native select dengan validation state
export function Select({
  controlSize = 'md',
  invalid = false,
  className,
  children,
  'aria-invalid': ariaInvalid,
  ...props
}: SelectProps) {
  return (
    <select
      {...props}
      aria-invalid={invalid ? true : ariaInvalid}
      className={classNames('ds-control', 'ds-select', `ds-control--${controlSize}`, className)}
    >
      {children}
    </select>
  )
}
