import { FC, useLayoutEffect, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ColumnInstance, Row, useTable } from 'react-table'
import { KTCard, KTCardBody, KTIcon } from '../../../../_metronic/helpers'
import { PageTitle, useLayout } from '../../../../_metronic/layout/core'
import { ModalProvider } from '../../order/core/_ModalProvider'
import { SalesByProductListFilter } from './components/header/SalesByProductListFilter'
import { SalesByProductSearchComponent } from './components/header/SalesByProductSearchComponent'
import { SalesByProductListPagination } from './components/pagination/SalesByProductListPagination'
import { IOutlet, IOutletDummyState } from './core/_models'
import { CustomHeaderColumn } from './table/columns/CustomHeaderColumn'
import { CustomRow } from './table/columns/CustomRow'
import { outletColumns } from './table/columns/_columns'
import { SalesByProductListToolbar } from './components/header/SalesByProductListToolbar'

const SalesByProductListPage: FC = () => {
  const columns = useMemo(() => outletColumns, [])
  const { getTableBodyProps, getTableProps, headers, rows, prepareRow } = useTable({
    columns,
    data: IOutletDummyState,
  })

  return (
    <>
      <ModalProvider>
        <KTCard className='py-4'>
          <div className='card-header border-0'>
            <SalesByProductSearchComponent />
            {/* begin::Card toolbar */}
            <div className='card-toolbar'>
              {/* begin::Group actions */}
              {/* {selected.length > 0 ? <TransactionHistoryListGrouping /> : <TransactionHistoryListToolbar />} */}
              {<SalesByProductListToolbar />}
              {<SalesByProductListFilter />}
              <button className='btn btn-info btn-sm me-5 ms-5' type='button'>
                Download
              </button>
              {/* end::Group actions */}
              {/* begin::Add user */}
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
                <tbody className='text-dark mb-1 fs-6' {...getTableBodyProps()}>
                  {rows.length > 0 ? (
                    <>
                      <tr>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td className='text-muted fw-bold'>TOTAL</td>
                        <td className='text-success fw-bold'>800.000.000</td>
                        <td className='text-success fw-bold'>450.000.000</td>
                        <td className='text-success fw-bold'>8.000.000</td>
                        <td className='text-success fw-bold'>1.600.000.000</td>
                        <td className='text-success fw-bold'>800.000.000</td>
                        <td className='text-success fw-bold'>2.400.000.000</td>
                      </tr>
                      {rows.map((row: Row<IOutlet>, i) => {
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
            <SalesByProductListPagination />
          </KTCardBody>
        </KTCard>
      </ModalProvider>
    </>
  )
}

const SalesByProductListWrapper: FC = () => {
  return (
    <>
      <PageTitle breadcrumbs={[]}>Sales By Product</PageTitle>
      <SalesByProductListPage />
    </>
  )
}

export default SalesByProductListWrapper
