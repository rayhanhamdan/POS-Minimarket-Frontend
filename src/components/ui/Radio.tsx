import { useId } from 'react'
import type { ComponentPropsWithRef, ReactNode } from 'react'
import { classNames } from './class-names'

export interface RadioProps extends Omit<ComponentPropsWithRef<'input'>, 'type' | 'children'> {
  label: ReactNode
  name: string
}

// Menampilkan radio untuk pemilihan satu opsi
export function Radio({ label, name, id, className, disabled, ...props }: RadioProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId

  return (
    <label
      htmlFor={inputId}
      className={classNames('ds-choice', 'ds-radio', disabled && 'ds-choice--disabled', className)}
    >
      <input {...props} id={inputId} type="radio" name={name} disabled={disabled} />

      <span>{label}</span>
    </label>
  )
}
