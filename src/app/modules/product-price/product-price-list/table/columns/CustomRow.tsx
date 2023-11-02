// @ts-nocheck
import clsx from 'clsx'
import {FC} from 'react'
import {Row} from 'react-table'
import {useProductPrice} from '../../../core/PriceProvider'
import {Product, ProductByVariant} from '../../../core/_models'

type Props = {
  row: Row<ProductByVariant>
}

const absoluteTdContents = ['barcode', 'variant', 'price', 'sell_price', 'hpp', 'discount']

const CustomRow: FC<Props> = ({row}) => {
  const {selectedProduct} = useProductPrice()
  return (
    <tr {...row.getRowProps()}>
      {row.cells.map((cell) => {
        return (
          <td
            {...cell.getCellProps()}
            className={clsx('position-relative', {
              'text-end min-w-100px': cell.column.id === 'actions',
              'bg-light-primary': row.index % 2 === 0,
              'min-w-200px px-0': absoluteTdContents.includes(cell.column.id),
            })}
            // colSpan={cell.column.id === 'Price' ? 3 : 1}
          >
            {cell.render('Cell')}
          </td>
        )
      })}
    </tr>
  )
}

export {CustomRow}
