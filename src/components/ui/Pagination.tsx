import { Fragment } from 'react'
import { Button } from './Button'

export interface PaginationProps {
  page: number
  pageSize: number
  totalItems: number
  onPageChange: (page: number) => void
  disabled?: boolean
}

// Memastikan angka berada pada rentang yang valid
function normalizeNumber(value: number, fallback: number, minimum: number) {
  return Number.isFinite(value) ? Math.max(minimum, Math.floor(value)) : fallback
}

// Menampilkan navigasi halaman berdasarkan jumlah data
export function Pagination({
  page,
  pageSize,
  totalItems,
  onPageChange,
  disabled = false,
}: PaginationProps) {
  const safePageSize = normalizeNumber(pageSize, 10, 1)
  const safeTotal = normalizeNumber(totalItems, 0, 0)

  const totalPages = Math.max(1, Math.ceil(safeTotal / safePageSize))

  const currentPage = Math.min(totalPages, normalizeNumber(page, 1, 1))

  const firstItem = safeTotal === 0 ? 0 : (currentPage - 1) * safePageSize + 1

  const lastItem = Math.min(safeTotal, currentPage * safePageSize)

  // Membatasi jumlah tombol halaman yang ditampilkan
  const visiblePages = Array.from(
    new Set([1, currentPage - 1, currentPage, currentPage + 1, totalPages]),
  )
    .filter((item) => item >= 1 && item <= totalPages)
    .sort((a, b) => a - b)

  return (
    <nav className="ds-pagination" aria-label="Navigasi halaman data">
      <p className="ds-pagination__summary" aria-live="polite">
        {firstItem}–{lastItem} dari {safeTotal} data
      </p>

      <div className="ds-pagination__actions">
        <Button
          size="sm"
          variant="outline"
          disabled={disabled || currentPage <= 1}
          aria-label="Halaman sebelumnya"
          onClick={() => onPageChange(currentPage - 1)}
        >
          Sebelumnya
        </Button>

        {visiblePages.map((item, index) => (
          <Fragment key={item}>
            {index > 0 && item - visiblePages[index - 1] > 1 && <span aria-hidden="true">…</span>}

            <Button
              size="sm"
              variant={item === currentPage ? 'primary' : 'outline'}
              disabled={disabled}
              aria-label={`Halaman ${item}`}
              aria-current={item === currentPage ? 'page' : undefined}
              onClick={() => {
                if (item !== currentPage) {
                  onPageChange(item)
                }
              }}
            >
              {item}
            </Button>
          </Fragment>
        ))}

        <Button
          size="sm"
          variant="outline"
          disabled={disabled || currentPage >= totalPages}
          aria-label="Halaman berikutnya"
          onClick={() => onPageChange(currentPage + 1)}
        >
          Berikutnya
        </Button>
      </div>
    </nav>
  )
}
