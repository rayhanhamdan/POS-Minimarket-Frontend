import { useId } from 'react'
import type { ReactNode } from 'react'
import { ThemeToggle } from '../ui/ThemeToggle'
import { LayoutIcon } from './LayoutIcon'

interface AuthLayoutProps {
  title: string
  description?: string
  children: ReactNode
}

// Menyediakan kerangka halaman autentikasi
export function AuthLayout({ title, description, children }: AuthLayoutProps) {
  const contentId = useId()
  const headingId = useId()

  return (
    <main className="ds-auth-layout">
      {/* Melompati pengaturan tema menuju area autentikasi */}
      <a
        className="ds-layout-skip-link"
        href={`#${contentId}`}
        onClick={(event) => {
          event.preventDefault()
          document.getElementById(contentId)?.focus()
        }}
      >
        Lewati ke konten utama
      </a>

      <div className="ds-auth-layout__toolbar">
        <ThemeToggle />
      </div>

      <div className="ds-auth-layout__content">
        <div className="ds-auth-layout__brand">
          <span className="ds-layout-brand-icon">
            <LayoutIcon name="store" size={28} />
          </span>

          <strong>POS Minimarket</strong>
        </div>

        <section
          id={contentId}
          className="ds-auth-layout__card ds-accessible-content"
          aria-labelledby={headingId}
          tabIndex={-1}
        >
          <h1 id={headingId}>{title}</h1>
          {description && <p>{description}</p>}
          <div className="ds-auth-layout__body">{children}</div>
        </section>
      </div>
    </main>
  )
}
