import type { ComponentPropsWithRef } from 'react'
import { classNames } from './class-names'

export interface TextareaProps extends ComponentPropsWithRef<'textarea'> {
  invalid?: boolean
}

// Menampilkan input teks multiline
export function Textarea({
  invalid = false,
  rows = 3,
  className,
  'aria-invalid': ariaInvalid,
  ...props
}: TextareaProps) {
  return (
    <textarea
      {...props}
      rows={rows}
      aria-invalid={invalid ? true : ariaInvalid}
      className={classNames('ds-control', 'ds-textarea', className)}
    />
  )
}
