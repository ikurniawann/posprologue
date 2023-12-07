import { FC} from 'react'
import { Link } from 'react-router-dom'
import { KTCard, KTIcon } from '../../../../_metronic/helpers'
import { PageTitle } from '../../../../_metronic/layout/core'
import { ModalProvider } from '../../order/core/_ModalProvider'
import { ChartOfAccountListFilter } from './components/header/SalesInvoiceListFilter'
import { SalesInvoiceSearchComponent } from './components/header/SalesInvoiceSearchComponent'
import { ListViewProvider } from '../core/ListViewProvider'
import { QueryRequestProvider } from '../core/QueryRequestProvider'
import { QueryResponseProvider } from '../core/QueryResponseProvider'
import { SalesInvoiceTable } from './table/SalesInvoiceTable'
import { Summary } from './components/summary/Summary'

const SalesInvoiceListPage: FC = () => {
  return (
    <>
      <ModalProvider>
        <div className='d-flex flex-row gap-4'>
          <div className='flex-fill'>
            <Summary
              className='card-xl'
              // className='card-xl-stretch mb-xl-8'
              svgIcon='chart-simple'
              color='primary'
              iconColor='white'
              title='Rp 3.150.000.000'
              titleColor='white'
              descriptionColor='white'
              description='Unpaid Invoice'
            />
          </div>
          <div className='flex-fill'>
            <Summary
              className='card-xl'
              // className='card-xl-stretch mb-xl-8'
              svgIcon='book'
              color='info'
              iconColor='white'
              title='Rp 346.500.000'
              titleColor='white'
              descriptionColor='white'
              description='Overdue Invoice'
            />
          </div>
          <div className='flex-fill'>
            <Summary
              className='card-xl'
              // className='card-xl-stretch mb-xl-8'
              svgIcon='dollar'
              color='success'
              iconColor='white'
              title='Rp 260.330.578,51'
              titleColor='white'
              descriptionColor='white'
              description='Paid Invoice'
            />
          </div>
        </div>
        <KTCard className='py-4 mt-8 shadow-wit-2'>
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
          <SalesInvoiceTable/>
        </KTCard>
      </ModalProvider>
    </>
  )
}

const SalesInvoiceListWrapper: FC = () => {
  return (
    <QueryRequestProvider>
      <QueryResponseProvider>
        <ListViewProvider>
          <>
            <PageTitle breadcrumbs={[]}>Sales Invoice</PageTitle>
            <SalesInvoiceListPage />
          </>
        </ListViewProvider>
      </QueryResponseProvider>
    </QueryRequestProvider>
  )
}

export default SalesInvoiceListWrapper
