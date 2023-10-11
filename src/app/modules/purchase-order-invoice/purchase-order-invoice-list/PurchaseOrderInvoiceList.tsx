import {FC, useLayoutEffect, useMemo} from 'react'
import {Link} from 'react-router-dom'
import {ColumnInstance, Row, useTable} from 'react-table'
import {KTCard, KTCardBody, KTIcon} from '../../../../_metronic/helpers'
import {PageTitle, useLayout} from '../../../../_metronic/layout/core'
import {ModalProvider} from '../../order/core/_ModalProvider'
import {PurchaseOrderInvoiceListFilter} from './components/header/PurchaseOrderInvoiceListFilter'
import {PurchaseOrderInvoiceSearchComponent} from './components/header/PurchaseOrderInvoiceSearchComponent'
import {PurchaseOrderInvoiceListPagination} from './components/pagination/PurchaseOrderInvoiceListPagination'
import {IOutlet, IOutletDummyState} from './core/_models'
import {CustomHeaderColumn} from './table/columns/CustomHeaderColumn'
import {CustomRow} from './table/columns/CustomRow'
import {outletColumns} from './table/columns/_columns'

const PurchaseOrderInvoiceListPage: FC = () => {
  const columns = useMemo(() => outletColumns, [])
  const {getTableBodyProps, getTableProps, headers, rows, prepareRow} = useTable({
    columns,
    data: IOutletDummyState,
  })

  return (
    <>
      <ModalProvider>
        <KTCard className='py-4'>
          <div className='card-header border-0'>
            <PurchaseOrderInvoiceSearchComponent />
            {/* begin::Card toolbar */}
            <div className='card-toolbar'>
              {/* begin::Group actions */}
              {/* {selected.length > 0 ? <TransactionHistoryListGrouping /> : <TransactionHistoryListToolbar />} */}
              {<PurchaseOrderInvoiceListFilter />}
              {/* end::Group actions */}
              {/* begin::Add user */}
              <Link to='/finance-of-accounting/purchase-order-invoice/add' className='link-primary'>
                <button type='button' className='btn btn-primary ms-5'>
                  <KTIcon iconName='plus' className='fs-2' />
                  Add Purchase Order Invoice
                </button>
              </Link>
              {/* end::Add user */}
            </div>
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
                    {headers.map((column: ColumnInstance<IOutlet>) => (
                      <CustomHeaderColumn key={column.id} column={column} />
                    ))}
                  </tr>
                </thead>
                <tbody className='text-gray-600 fw-bold' {...getTableBodyProps()}>
                  {rows.length > 0 ? (
                    rows.map((row: Row<IOutlet>, i) => {
                      prepareRow(row)
                      return <CustomRow row={row} key={`row-${i}-${row.id}`} />
                    })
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
            <PurchaseOrderInvoiceListPagination />
          </KTCardBody>
        </KTCard>
      </ModalProvider>
    </>
  )
}

const PurchaseOrderInvoiceListWrapper: FC = () => {
  return (
    <>
      <PageTitle breadcrumbs={[]}>Purchase Order Invoice</PageTitle>
      <PurchaseOrderInvoiceListPage />
    </>
  )
}

export default PurchaseOrderInvoiceListWrapper
