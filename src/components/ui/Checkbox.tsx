import { useId } from 'react'
import type { ComponentPropsWithRef, ReactNode } from 'react'
import { classNames } from './class-names'

export interface CheckboxProps extends Omit<ComponentPropsWithRef<'input'>, 'type' | 'children'> {
  label: ReactNode
}

// Menampilkan checkbox dengan label yang terhubung
export function Checkbox({ label, id, className, disabled, ...props }: CheckboxProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId

  return (
    <label
      htmlFor={inputId}
      className={classNames(
        'ds-choice',
        'ds-checkbox',
        disabled && 'ds-choice--disabled',
        className,
      )}
    >
      <input {...props} id={inputId} type="checkbox" disabled={disabled} />

      <span>{label}</span>
    </label>
  )
}
