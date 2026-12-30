import { useId, useRef } from 'react'
import { Button } from './Button'
import { Input } from './Input'
import { Label } from './Label'
import { classNames } from './class-names'

export interface SearchInputProps {
  id?: string
  label?: string
  placeholder?: string
  value: string
  onValueChange: (value: string) => void
  disabled?: boolean
  className?: string
}

// Menampilkan input pencarian dengan tombol reset
export function SearchInput({
  id,
  label = 'Cari data',
  placeholder = 'Masukkan kata kunci',
  value,
  onValueChange,
  disabled = false,
  className,
}: SearchInputProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const inputRef = useRef<HTMLInputElement>(null)

  return (
    <div className={classNames('ds-search', className)}>
      <Label htmlFor={inputId}>{label}</Label>

      <div className="ds-search__controls">
        <Input
          ref={inputRef}
          id={inputId}
          type="search"
          value={value}
          placeholder={placeholder}
          disabled={disabled}
          onChange={(event) => onValueChange(event.target.value)}
        />

        <Button
          variant="outline"
          aria-label="Hapus pencarian"
          disabled={disabled || value.length === 0}
          onClick={() => {
            onValueChange('')
            inputRef.current?.focus()
          }}
        >
          Hapus
        </Button>
      </div>
    </div>
  )
}
