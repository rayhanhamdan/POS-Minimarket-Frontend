import type { Key, ReactNode } from 'react'
import { TableHeader } from './TableHeader'
import type { DataColumn } from './TableHeader'
import { TableRow } from './TableRow'
import { EmptyState } from './EmptyState'

export interface DataTableProps<T> {
  id?: string
  caption: string
  columns: readonly DataColumn<T>[]
  rows: readonly T[]
  getRowKey: (row: T) => Key
  emptyContent?: ReactNode
}

// Menampilkan tabel generik dengan horizontal scrolling
export function DataTable<T>({
  id,
  caption,
  columns,
  rows,
  getRowKey,
  emptyContent,
}: DataTableProps<T>) {
  if (columns.length === 0) {
    return <EmptyState title="Kolom tabel belum tersedia" />
  }

  return (
    <div className="ds-table-scroll" role="region" aria-label={caption} tabIndex={0}>
      <table id={id} className="ds-data-table">
        <caption className="sr-only">{caption}</caption>

        <TableHeader columns={columns} />

        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length}>{emptyContent ?? <EmptyState />}</td>
            </tr>
          ) : (
            rows.map((row) => <TableRow key={getRowKey(row)} row={row} columns={columns} />)
          )}
        </tbody>
      </table>
    </div>
  )
}
