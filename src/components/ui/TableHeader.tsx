import type { ReactNode } from 'react'
import { classNames } from './class-names'

export type TableAlignment = 'start' | 'center' | 'end'

// Menentukan konfigurasi setiap kolom tabel
export interface DataColumn<T> {
  id: string
  header: ReactNode
  render: (row: T) => ReactNode
  align?: TableAlignment
  rowHeader?: boolean
}

export interface TableHeaderProps<T> {
  columns: readonly DataColumn<T>[]
}

// Menampilkan header tabel berdasarkan konfigurasi kolom
export function TableHeader<T>({ columns }: TableHeaderProps<T>) {
  return (
    <thead className="ds-table-header">
      <tr>
        {columns.map((column) => (
          <th
            key={column.id}
            scope="col"
            className={classNames('ds-table-cell', `ds-table-cell--${column.align ?? 'start'}`)}
          >
            {column.header}
          </th>
        ))}
      </tr>
    </thead>
  )
}
