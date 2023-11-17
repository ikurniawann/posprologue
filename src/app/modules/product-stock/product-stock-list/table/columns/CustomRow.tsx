// @ts-nocheck
import clsx from 'clsx'
import {FC} from 'react'
import {Row} from 'react-table'
import {useProductStock} from '../../../core/StockProvider'

type Props = {
  row: Row<ProductByVariant>
}

const absoluteTdContents = ['barcode', 'variant', 'price', 'discount', 'sell_price', 'quantity']

const CustomRow: FC<Props> = ({row}) => {
  const {selectedProduct} = useProductStock()
  return (
    <tr {...row.getRowProps()}>
      {row.cells.map((cell) => {
        return (
          <td
            {...cell.getCellProps()}
            className={clsx('position-relative', {
              'text-end min-w-100px': cell.column.id === 'actions',
              'bg-light-primary': selectedProduct?.id === row.original.id,
              'min-w-200px px-0': absoluteTdContents.includes(cell.column.id),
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
