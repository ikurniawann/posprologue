import {FC, useLayoutEffect, useMemo} from 'react'
import {Link} from 'react-router-dom'
import {ColumnInstance, Row, useTable} from 'react-table'
import {KTCard, KTCardBody, KTIcon} from '../../../../_metronic/helpers'
import {PageTitle, useLayout} from '../../../../_metronic/layout/core'
import {ModalProvider} from '../../order/core/_ModalProvider'
import {SalesByProductListFilter} from './components/header/SalesByProductListFilter'
import {SalesByProductSearchComponent} from './components/header/SalesByProductSearchComponent'
import {SalesByProductListPagination} from './components/pagination/SalesByProductListPagination'
import {IOutlet, IOutletDummyState, ListReportByProduct, ReportByProduct} from './core/_models'
import {CustomHeaderColumn} from './table/columns/CustomHeaderColumn'
import {CustomRow} from './table/columns/CustomRow'
import {reportProductColumn} from './table/columns/_columns'
import {SalesByProductListToolbar} from './components/header/SalesByProductListToolbar'
import {QueryRequestProvider} from '@/app/modules/sales-by-product/sales-by-product-list/core/QueryRequestProvider'
import {
  QueryResponseProvider,
  useQueryResponseData,
  useQueryResponseLoading,
} from '@/app/modules/sales-by-product/sales-by-product-list/core/QueryResponseProvider'
import {ListViewProvider} from '@/app/modules/sales-by-product/sales-by-product-list/core/ListViewProvider'
import {formatRupiah} from '@/app/utils'
import { SalesByProductListLoading } from './components/loading/SalesByProductListLoading'

const SalesByProductListPage: FC = () => {
  const products = useQueryResponseData()
  const isLoading = useQueryResponseLoading()
  const data = useMemo(() => products?.list ?? [], [products?.list])
  const columns = useMemo(() => reportProductColumn, [])
  const {getTableBodyProps, getTableProps, headers, rows, prepareRow} = useTable({
    columns,
    data: data as ListReportByProduct[],
  })
 
  return (
    <>
      <ModalProvider>
        <KTCard className='py-4 shadow-wit-2'>
          <div className='card-header border-0 justify-content-end'>
            {/* begin::Card toolbar */}
            <div className='card-toolbar'>{<SalesByProductListFilter />}</div>
            {/* end::Card toolbar */}
          </div>
          <KTCardBody className='py-4'>
            <div className='table-responsive'>
              <table
                id='kt_table_transaction_history'
                className='table align-middle table-row-dashed fs-6 gy-5 dataTable no-footer'
                {...getTableProps()}
              >
                <thead>
                  <tr className='text-start text-muted fw-bolder fs-7 text-uppercase gs-0'>
                    {headers.map((column: ColumnInstance<ReportByProduct>) => (
                      <CustomHeaderColumn key={column.id} column={column} />
                    ))}
                  </tr>
                </thead>
                <tbody className='text-dark mb-1 fs-6' {...getTableBodyProps()}>
                  {rows.length > 0 ? (
                    <>
                      <tr className='bg-light-success'>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td className='fw-bold'></td>
                        <td className='fw-bold'>{products.summary?.total_qty}</td>
                        <td className='fw-bold'>
                          Rp. {formatRupiah(products.summary?.total_gross_sales as number)}
                        </td>
                        <td className='fw-bold'>
                          Rp. {formatRupiah(products.summary?.total_discount as number)}
                        </td>
                        <td className='fw-bold'>
                          Rp. {formatRupiah(products.summary?.total_subtotal as number)}
                        </td>
                        <td className='fw-bold'>
                          Rp. {formatRupiah(products.summary?.total_total_cogs as number)}
                        </td>
                        <td className='fw-bold'>
                          Rp. {formatRupiah(products.summary?.total_gross_profit as number)}
                        </td>
                      </tr>
                      {rows.map((row: Row<ReportByProduct>, i) => {
                        prepareRow(row)
                        return <CustomRow row={row} key={`row-${i}-${row.id}`} />
                      })}
                    </>
                  ) : (
                    <tr>
                      <td colSpan={8}>
                        <div className='d-flex text-center w-100 align-content-center justify-content-center'>
                          No matching records found
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            {/* <SalesByProductListPagination /> */}
            {isLoading && <SalesByProductListLoading />}
          </KTCardBody>
        </KTCard>
      </ModalProvider>
    </>
  )
}

const SalesByProductListWrapper: FC = () => {
  return (
    <>
      <QueryRequestProvider>
        <QueryResponseProvider>
          <ListViewProvider>
            <PageTitle breadcrumbs={[]}>Revenue By Product</PageTitle>
            <SalesByProductListPage />
          </ListViewProvider>
        </QueryResponseProvider>
      </QueryRequestProvider>
    </>
  )
}

export default SalesByProductListWrapper
