import type { ReactNode } from 'react'

interface PageHeaderProps {
  title: string
  description?: string
  actions?: ReactNode
}

// Menyediakan judul dan action halaman
export function PageHeader({ title, description, actions }: PageHeaderProps) {
  return (
    <div className="ds-page-header">
      <div className="ds-page-header__content">
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>

      {actions && <div className="ds-page-header__actions">{actions}</div>}
    </div>
  )
}
