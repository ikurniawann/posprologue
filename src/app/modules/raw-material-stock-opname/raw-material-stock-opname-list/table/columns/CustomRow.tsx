// @ts-nocheck
import clsx from 'clsx'
import {FC} from 'react'
import {Row} from 'react-table'
import {useStockOpnameDetail} from '../../../core/StockOpnameDetailProvider'
import {Product} from '../../../core/_models'

type Props = {
  row: Row<Product>
}

const CustomRow: FC<Props> = ({row}) => {
  const {stockOpnameData} = useStockOpnameDetail()
  return (
    <tr {...row.getRowProps()}>
      {row.cells.map((cell) => {
        return (
          <td
            {...cell.getCellProps()}
            className={clsx('position-relative', {
              'text-end min-w-100px': cell.column.id === 'actions',
              // 'bg-light-primary': stockOpnameData?.id === row.original.id,
            })}
          >
            {cell.render('Cell')}
          </td>
        )
      })}
    </tr>
  )
}

export {CustomRow}
