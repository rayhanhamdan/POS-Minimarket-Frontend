import type { DataColumn } from './TableHeader'
import { classNames } from './class-names'

export interface TableRowProps<T> {
  row: T
  columns: readonly DataColumn<T>[]
}

// Merender satu baris berdasarkan data dan kolom
export function TableRow<T>({ row, columns }: TableRowProps<T>) {
  return (
    <tr className="ds-table-row">
      {columns.map((column) => {
        const cellClass = classNames('ds-table-cell', `ds-table-cell--${column.align ?? 'start'}`)

        if (column.rowHeader) {
          return (
            <th key={column.id} scope="row" className={cellClass}>
              {column.render(row)}
            </th>
          )
        }

        return (
          <td key={column.id} className={cellClass}>
            {column.render(row)}
          </td>
        )
      })}
    </tr>
  )
}
