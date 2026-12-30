import type { ReactNode } from 'react'
import { Card } from './Card'
import { Badge } from './Badge'
import type { BadgeVariant } from './Badge'
import { classNames } from './class-names'

export interface SummaryCardProps {
  title: string
  value: ReactNode
  description?: string
  status?: {
    label: string
    variant?: BadgeVariant
  }
  className?: string
}

// Menampilkan ringkasan statistik
export function SummaryCard({ title, value, description, status, className }: SummaryCardProps) {
  return (
    <Card className={classNames('ds-summary-card', className)}>
      <h3 className="ds-summary-card__title">{title}</h3>

      <div className="ds-summary-card__value">{value}</div>

      {description && <p className="ds-summary-card__description">{description}</p>}

      {status && <Badge variant={status.variant ?? 'neutral'}>{status.label}</Badge>}
    </Card>
  )
}
