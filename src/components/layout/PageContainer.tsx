import type { ReactNode } from 'react'

interface PageContainerProps {
  children: ReactNode
  className?: string
  wide?: boolean
}

// Menstandarkan padding dan lebar konten
export function PageContainer({ children, className = '', wide = false }: PageContainerProps) {
  return (
    <div
      className={['ds-page-container', wide ? 'ds-page-container--wide' : '', className]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </div>
  )
}
