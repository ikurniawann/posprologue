import {useInstance} from '@/app/utils/hooks/useInstance'
import {KTCardBody} from '@/_metronic/helpers'
import {TableLoading} from '@/_metronic/partials/content/table-loading/TableLoading'
import {useMemo} from 'react'
import {ColumnInstance, useTable} from 'react-table'
import {useProductPrice} from '../../core/PriceProvider'
import {useQueryRequest} from '../../core/QueryRequestProvider'
import {
  useQueryResponseData,
  useQueryResponseLoading,
  useQueryResponsePagination,
} from '../../core/QueryResponseProvider'
import {ProductByVariant} from '../../core/_models'
import {CustomHeaderColumn} from './columns/CustomHeaderColumn'
import {productsColumns} from './columns/_columns'

const ProductTable = () => {
  const {state} = useQueryRequest()
  const products = useQueryResponseData()
  const isLoading = useQueryResponseLoading()
  // const {page, totalCount} = useQueryResponsePagination()
  const {form} = useProductPrice()

  const updatedQuery = useMemo(() => state, [state])
  const data = useMemo(() => {
    if (!form.length) {
      return []
    }
    // const newData: any[] = products
    const newData: any[] = []
    products.forEach((product, i) => {
      const no = i + 1
      product.combination?.forEach((combination) => {
        console.log(combination)
        newData.push({
          ...product,
          num: no,
          alt_combination: combination,
        })
      })
    })

    return newData
  }, [products, form])
  const columns = useMemo(() => productsColumns, [])
  const {getTableProps, getTableBodyProps, headers, rows, prepareRow, rowSpanHeaders} = useTable(
    {
      columns,
      data,
      // initialState: {pageIndex: page - 1},
      // manualPagination: true,
      // pageCount: totalCount,
    },
    (hooks) => {
      hooks.useInstance.push(useInstance)
    }
    // usePagination
  )

  return (
    <KTCardBody className='py-4'>
      <div className='table-responsive '>
        {updatedQuery?.filter?.outlet_id && (
          <table
            id='kt_table_users'
            className='table align-middle table-row-dashed fs-6 gy-5 dataTable no-footer spanned'
            {...getTableProps()}
          >
            <thead>
              <tr className='text-start text-muted fw-bolder fs-7 text-uppercase gs-0'>
                {headers.map((column: ColumnInstance<ProductByVariant>) => (
                  <CustomHeaderColumn key={column.id} column={column} />
                ))}
              </tr>
            </thead>
            <tbody className='text-dark mb-1 fs-6' {...getTableBodyProps()}>
              {rows.length > 0 &&
                rows.map((row: any, i) => {
                  prepareRow(row)

                  for (let j = 0; j < row.allCells.length; j++) {
                    let cell = row.allCells[j]
                    let rowSpanHeader = rowSpanHeaders.find((x) => x.id === cell.column.id)

                    if (rowSpanHeader !== undefined) {
                      if (
                        rowSpanHeader.topCellValue === null ||
                        rowSpanHeader.topCellValue !== cell.value
                      ) {
                        cell.isRowSpanned = false
                        rowSpanHeader.topCellValue = cell.value
                        rowSpanHeader.topCellIndex = i
                        cell.rowSpan = 1
                      } else {
                        ;(rows as any)[rowSpanHeader.topCellIndex].allCells[j].rowSpan++
                        cell.isRowSpanned = true
                      }
                    }
                  }
                  return null

                  // return <CustomRow row={row} key={`row-${i}-${row.id}`} />
                })}
              {rows.length > 0 ? (
                rows.map((row) => {
                  return (
                    <tr {...row.getRowProps()}>
                      {row.cells.map((cell: any) => {
                        if (cell.isRowSpanned) return null
                        else
                          return (
                            <td rowSpan={cell.rowSpan} {...cell.getCellProps()}>
                              {cell.render('Cell')}
                            </td>
                          )
                      })}
                    </tr>
                  )
                })
              ) : (
                <tr>
                  <td colSpan={9}>
                    <div className='d-flex text-center w-100 align-content-center justify-content-center py-5'>
                      No matching records found
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
      {/* <ProductPriceListPagination /> */}
      {isLoading && <TableLoading />}
    </KTCardBody>
  )
}

export {ProductTable}
