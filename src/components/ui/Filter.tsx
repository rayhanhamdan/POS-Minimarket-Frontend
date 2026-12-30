import { useId } from 'react'
import { Label } from './Label'
import { Select } from './Select'
import { classNames } from './class-names'

export interface FilterOption {
  value: string
  label: string
  disabled?: boolean
}

export interface FilterProps {
  id?: string
  label: string
  options: readonly FilterOption[]
  value: string
  onValueChange: (value: string) => void
  disabled?: boolean
  className?: string
}

// Menampilkan filter berdasarkan daftar opsi
export function Filter({
  id,
  label,
  options,
  value,
  onValueChange,
  disabled = false,
  className,
}: FilterProps) {
  const generatedId = useId()
  const selectId = id ?? generatedId

  return (
    <div className={classNames('ds-filter', className)}>
      <Label htmlFor={selectId}>{label}</Label>

      <Select
        id={selectId}
        value={value}
        disabled={disabled}
        onChange={(event) => onValueChange(event.target.value)}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value} disabled={option.disabled}>
            {option.label}
          </option>
        ))}
      </Select>
    </div>
  )
}
