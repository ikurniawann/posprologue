import {useMemo} from 'react'
import {ColumnInstance, Row, useTable} from 'react-table'
import { useQueryResponseData } from '../../../user-management/users-list/core/QueryResponseProvider'
import { useCartContext } from '../core/CartProvider'
import { cartColumns } from './columns/_columns'
import { CustomHeaderColumn } from '../../../user-management/users-list/table/columns/CustomHeaderColumn'
import { Cart } from '../core/_models'
import { CustomRow } from './columns/CustomRow'

const CartTable = () => {
  const { cartData } = useCartContext();
  const data = useMemo(() => cartData, [cartData])
  const columns = useMemo(() => cartColumns, [])
  const {getTableProps, getTableBodyProps, rows, headers, prepareRow} = useTable({
    columns,
    data,
  })

  return (
    <div className='table-responsive mb-8'>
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
          <tbody className='text-gray-600 fw-bold' {...getTableBodyProps()}>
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
      /*
      {/* <td className='pe-0'>
                        <div
                          className='position-relative d-flex align-items-center'
                          data-kt-dialer='true'
                          data-kt-dialer-min={1}
                          data-kt-dialer-max={10}
                          data-kt-dialer-step={1}
                          data-kt-dialer-decimals={0}
                        >
                          <button
                            type='button'
                            className='btn btn-icon btn-sm btn-light btn-icon-gray-400'
                            data-kt-dialer-control='decrease'
                          >
                            <i className='ki-duotone ki-minus fs-3x' />
                          </button>
                          <input
                            type='text'
                            className='form-control border-0 text-center px-0 fs-3 fw-bold text-gray-800 w-30px'
                            data-kt-dialer-control='input'
                            placeholder='Amount'
                            name='manageBudget'
                            readOnly={true}
                            defaultValue={2}
                          />
                          <button
                            type='button'
                            className='btn btn-icon btn-sm btn-light btn-icon-gray-400'
                            data-kt-dialer-control='increase'
                          >
                            <i className='ki-duotone ki-plus fs-3x' />
                          </button>
                        </div>
                      </td> }*/
  )
}

export {CartTable}
