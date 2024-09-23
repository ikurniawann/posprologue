// @ts-nocheck
import clsx from 'clsx'
import {FC} from 'react'
import {Row} from 'react-table'
import {ClosingShiftHistory, Product} from '../../../closing-shift-history-list/core/_models'

type Props = {
  row: Row<Product>
}

const CustomRow: FC<Props> = ({row}) => (
  <tr {...row.getRowProps()}>
    {row.cells.map((cell) => {
      return (
        <td
          {...cell.getCellProps()}
          className={clsx({
            'text-center': cell.column.id !== 'no' && cell.column.id !== 'name',
            'text-end min-w-100px': cell.column.id === 'actions',
          })}
        >
          {cell.render('Cell')}
        </td>
      )
    })}
  </tr>
)

export {CustomRow}
