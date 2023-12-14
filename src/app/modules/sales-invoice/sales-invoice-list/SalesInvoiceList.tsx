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
import { SalesInvoiceSummaryComponentTable } from './components/summary/SalesInvoiceSummaryComponent'

const SalesInvoiceListPage: FC = () => {
  return (
    <>
      <ModalProvider>
        <SalesInvoiceSummaryComponentTable/>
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
