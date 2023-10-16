import {FC, useLayoutEffect, useMemo} from 'react'
import {Link} from 'react-router-dom'
import {ColumnInstance, Row, useTable} from 'react-table'
import {KTCard, KTCardBody, KTIcon} from '../../../../_metronic/helpers'
import {PageTitle, useLayout} from '../../../../_metronic/layout/core'
import {ModalProvider} from '../../order/core/_ModalProvider'
import {ChartOfAccountListFilter} from './components/header/SalesInvoiceListFilter'
import {SalesInvoiceSearchComponent} from './components/header/SalesInvoiceSearchComponent'
import {SalesInvoiceListPagination} from './components/pagination/SalesInvoiceListPagination'
import {IOutlet, IOutletDummyState} from './core/_models'
import {CustomHeaderColumn} from './table/columns/CustomHeaderColumn'
import {CustomRow} from './table/columns/CustomRow'
import {outletColumns} from './table/columns/_columns'
import { Summary } from './components/summary/Summary'
import { optionsBrand, optionsSubBrand, optionsOutlet, optionsMonth, optionsYear } from '@/app/utils'
import Select from 'react-select'

const SalesInvoiceListPage: FC = () => {
  const columns = useMemo(() => outletColumns, [])
  const {getTableBodyProps, getTableProps, headers, rows, prepareRow} = useTable({
    columns,
    data: IOutletDummyState,
  })

  return (
    <>
      <ModalProvider>
      <div className="bg-white p-8 border border-secondary rounded-4">
        <div className="d-flex align-items-center">
          <div>
            <div className='me-4 text-primary fs-3'>
              <span
                className='bi fs-3 bi-chevron-left'
              />
              Back
            </div>
          </div>
          <div className="me-4">
            <Select options={optionsBrand} placeholder="All Brand" />
          </div>
          <div className="me-4">
            <Select options={optionsSubBrand} placeholder="All Sub Brand" />
          </div>
          <div className="me-4">
            <Select options={optionsOutlet} placeholder="All Outlet" />
          </div> 
          <div className="me-4">
            <Select options={optionsMonth} placeholder="Select Month" />
          </div>
          <div className="me-4">
            <Select options={optionsYear} placeholder="Select Year" />
          </div>
          <div className="me-4">
            <button className='border border-primary py-1 px-6 bg-primary rounded-1 text-white'>Search</button>
          </div>
        </div>
      </div>
      <div className='mt-8'>
        <div className='d-flex flex-row gap-4'>
          <div className='flex-fill'>
            <Summary
              className='card-xl mb-xl-8'
              // className='card-xl-stretch mb-xl-8'
              svgIcon='chart-simple'
              color='white'
              iconColor='primary'
              title='Rp 3.150.000.000'
              description='Unpaid Invoice'
            />
          </div>
          <div className='flex-fill'>
            <Summary
              className='card-xl mb-xl-8'
              // className='card-xl-stretch mb-xl-8'
              svgIcon='bank'
              color='dark'
              iconColor='white'
              title='Rp 346.500.000'
              titleColor='white'
              descriptionColor='white'
              description='Overdue Invoice'
            />
          </div>
          <div className='flex-fill'>
            <Summary
              className='card-xl mb-xl-8'
              // className='card-xl-stretch mb-xl-8'
              svgIcon='category'
              color='success'
              iconColor='white'
              title='Rp 260.330.578,51'
              titleColor='white'
              descriptionColor='white'
              description='Paid Invoice'
            />
          </div>
        </div>
      </div>
        <KTCard className='py-4'>
          <div className='card-header border-0'>
            <SalesInvoiceSearchComponent />
            {/* begin::Card toolbar */}
            <div className='card-toolbar'>
              {/* begin::Group actions */}
              {/* {selected.length > 0 ? <TransactionHistoryListGrouping /> : <TransactionHistoryListToolbar />} */}
              {<ChartOfAccountListFilter />}
              {/* end::Group actions */}
              {/* begin::Add user */}
              <Link to='/invoice/sales-invoice/add' className='link-primary'>
                <button type='button' className='btn btn-primary ms-5'>
                  <KTIcon iconName='plus' className='fs-2' />
                  Add Sales Invoice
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
            <SalesInvoiceListPagination />
          </KTCardBody>
        </KTCard>
      </ModalProvider>
    </>
  )
}

const SalesInvoiceListWrapper: FC = () => {
  return (
    <>
      <PageTitle breadcrumbs={[]}>Sales Invoice</PageTitle>
      <SalesInvoiceListPage />
    </>
  )
}

export default SalesInvoiceListWrapper
