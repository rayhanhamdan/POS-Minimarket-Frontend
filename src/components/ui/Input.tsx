import type { ComponentPropsWithRef } from 'react'
import { classNames } from './class-names'

export type InputSize = 'sm' | 'md' | 'lg'

export interface InputProps extends ComponentPropsWithRef<'input'> {
  controlSize?: InputSize
  invalid?: boolean
}

// Menampilkan kontrol input dengan validation state
export function Input({
  controlSize = 'md',
  invalid = false,
  className,
  type = 'text',
  'aria-invalid': ariaInvalid,
  ...props
}: InputProps) {
  return (
    <input
      {...props}
      type={type}
      aria-invalid={invalid ? true : ariaInvalid}
      className={classNames('ds-control', `ds-control--${controlSize}`, className)}
    />
  )
}
