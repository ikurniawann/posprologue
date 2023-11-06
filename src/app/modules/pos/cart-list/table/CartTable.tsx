import { useMemo } from 'react'
import { ColumnInstance, Row, useTable } from 'react-table'
import { CustomHeaderColumn } from '../../../user-management/user-management-list/table/columns/CustomHeaderColumn'
import { useCartContext } from '../core/CartProvider'
import { Cart } from '../core/_models'
import { CustomRow } from './columns/CustomRow'
import { cartColumns } from './columns/_columns'

const CartTable = () => {
  const { cart_data } = useCartContext();
  const data = useMemo(() => cart_data, [cart_data])
  const columns = useMemo(() => cartColumns, [])
  const {getTableProps, getTableBodyProps, rows, headers, prepareRow} = useTable({
    columns,
    data,
  })

  return (
    <div className='table-responsive mb-8' style={{ height: '400px' }}>
        <table
          id='kt_table_cart'
          className='table align-middle table-row-dashed fs-6 gy-5 dataTable no-footer'
          {...getTableProps()}
        >
         <thead>
            <tr className='text-start text-muted fw-bolder fs-7 text-uppercase gs-0'>
              {headers.map((column: ColumnInstance<Cart>) => (
                <CustomHeaderColumn key={column.id} column={column} />
              ))}
            </tr>
          </thead>
          <tbody className='text-dark mb-1 fs-6' {...getTableBodyProps()}>
            {rows.length > 0 ? (
              rows.map((row: Row<Cart>, i) => {
                prepareRow(row)
                return <CustomRow row={row} key={`row-${i}-${row.id}`} />
              })
            ) : (
              <tr>
                <td colSpan={7}>
                  <div className='d-flex text-center w-100 align-content-center justify-content-center'>
                    No matching records found
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
  )
}

export { CartTable }

