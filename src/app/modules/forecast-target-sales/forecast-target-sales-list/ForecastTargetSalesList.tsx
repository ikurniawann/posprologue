import {FC, useLayoutEffect, useMemo} from 'react'
import {Link} from 'react-router-dom'
import {ColumnInstance, Row, useTable} from 'react-table'
import {KTCard, KTCardBody, KTIcon} from '../../../../_metronic/helpers'
import {PageTitle, useLayout} from '../../../../_metronic/layout/core'
import {ModalProvider} from '../../order/core/_ModalProvider'
import {ForecastTargetSalesListFilter} from './components/header/ForecastTargetSalesListFilter'
import {ForecastTargetSalesSearchComponent} from './components/header/ForecastTargetSalesSearchComponent'
import {ForecastTargetSalesListPagination} from './components/pagination/ForecastTargetSalesListPagination'
import {IOutlet, IOutletDummyState} from './core/_models'
import {CustomHeaderColumn} from './table/columns/CustomHeaderColumn'
import {CustomRow} from './table/columns/CustomRow'
import {forecaseTargetSalesColumns} from './table/columns/_columns'

const ForecastTargetSalesListPage: FC = () => {
  const columns = useMemo(() => forecaseTargetSalesColumns, [])
  const {getTableBodyProps, getTableProps, headers, rows, prepareRow} = useTable({
    columns,
    data: IOutletDummyState,
  })

  return (
    <>
      <ModalProvider>
        <KTCard className='py-4'>
          <div className='card-header border-0'>
            <ForecastTargetSalesSearchComponent />
            {/* begin::Card toolbar */}
            <div className='card-toolbar'>
              {/* begin::Group actions */}
              {/* {selected.length > 0 ? <TransactionHistoryListGrouping /> : <TransactionHistoryListToolbar />} */}
              {<ForecastTargetSalesListFilter />}
              {/* end::Group actions */}
              {/* begin::Add user */}
              <Link to='/sales-marketing/forecast-target-sales/add' className='link-primary'>
                <button type='button' className='btn btn-primary ms-5'>
                  <KTIcon iconName='plus' className='fs-2' />
                  Add Forecast & Target Sales Configuration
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
            <ForecastTargetSalesListPagination />
          </KTCardBody>
        </KTCard>
      </ModalProvider>
    </>
  )
}

const ForecastTargetSalesListWrapper: FC = () => {
  return (
    <>
      <PageTitle breadcrumbs={[]}>Forecast & Target Sales Configuration</PageTitle>
      <ForecastTargetSalesListPage />
    </>
  )
}

export default ForecastTargetSalesListWrapper
