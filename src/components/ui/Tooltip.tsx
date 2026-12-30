import { useEffect, useId, useState } from 'react'
import type { ReactNode } from 'react'

export interface TooltipProps {
  content: string
  children: (props: { 'aria-describedby': string }) => ReactNode
}

// Menampilkan informasi tambahan pada kontrol
export function Tooltip({ content, children }: TooltipProps) {
  const tooltipId = useId()
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  const visible = (hovered || focused) && !dismissed

  // Menutup tooltip ketika tombol Escape ditekan
  useEffect(() => {
    if (!visible) return

    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setDismissed(true)
      }
    }

    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('keydown', handleEscape)
    }
  }, [visible])

  return (
    <span
      className="ds-tooltip"
      onPointerEnter={() => {
        setHovered(true)
        setDismissed(false)
      }}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => {
        setFocused(true)
        setDismissed(false)
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setFocused(false)
        }
      }}
    >
      {children({ 'aria-describedby': tooltipId })}

      <span id={tooltipId} role="tooltip" hidden={!visible} className="ds-tooltip__content">
        {content}
      </span>
    </span>
  )
}
