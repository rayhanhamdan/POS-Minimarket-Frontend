import { useId } from 'react'
import type { ComponentPropsWithRef, ReactNode } from 'react'
import { classNames } from './class-names'

export interface SwitchProps extends Omit<ComponentPropsWithRef<'input'>, 'type' | 'children'> {
  label: ReactNode
}

// Menampilkan kontrol aktif dan nonaktif
export function Switch({ label, id, className, disabled, ...props }: SwitchProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId

  return (
    <label
      htmlFor={inputId}
      className={classNames('ds-switch', disabled && 'ds-choice--disabled', className)}
    >
      <input
        {...props}
        id={inputId}
        type="checkbox"
        role="switch"
        className="ds-switch__input"
        disabled={disabled}
      />

      <span className="ds-switch__track" aria-hidden="true" />

      <span>{label}</span>
    </label>
  )
}
