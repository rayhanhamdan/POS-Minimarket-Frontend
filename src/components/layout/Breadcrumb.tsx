import { Fragment } from 'react'
import { LayoutIcon } from './LayoutIcon'
import type { BreadcrumbItem } from './layout-types'

interface BreadcrumbProps {
  items: BreadcrumbItem[]
}

// Menampilkan hierarki halaman secara semantik
export function Breadcrumb({ items }: BreadcrumbProps) {
  if (items.length === 0) return null

  return (
    <nav className="ds-breadcrumb" aria-label="Breadcrumb">
      <ol>
        {items.map((item, index) => {
          const current = index === items.length - 1

          return (
            <Fragment key={`${index}-${item.label}`}>
              <li>
                {index > 0 && <LayoutIcon name="chevron" size={14} />}

                {current ? (
                  <span aria-current="page">{item.label}</span>
                ) : item.onClick ? (
                  <button type="button" onClick={item.onClick}>
                    {item.label}
                  </button>
                ) : (
                  <span>{item.label}</span>
                )}
              </li>
            </Fragment>
          )
        })}
      </ol>
    </nav>
  )
}
