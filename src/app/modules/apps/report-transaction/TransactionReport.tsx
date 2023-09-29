import {useLayoutEffect} from 'react'
import {useLayout} from '../../../../_metronic/layout/core'
import {
  ListViewProvider,
  useListView,
} from '../transaction-history/transaction-history-list/core/ListViewProvider'
import {QueryRequestProvider} from '../transaction-history/transaction-history-list/core/QueryRequestProvider'
import {QueryResponseProvider} from '../transaction-history/transaction-history-list/core/QueryResponseProvider'
import {TransactionReportInvoice} from './report-transaction-invoice/TransactionReportInvoice'
import {TransactionReportHeader} from './report-transaction-invoice/components/header/TransactionReportHeader'

const TransactionReport = () => {
  const {itemIdForUpdate} = useListView()
  return (
    <>
      <TransactionReportHeader />
      <TransactionReportInvoice />
    </>
  )
}

const TransactionReportWrapper = () => (
  <QueryRequestProvider>
    <QueryResponseProvider>
      <ListViewProvider>
        <TransactionReport />
      </ListViewProvider>
    </QueryResponseProvider>
  </QueryRequestProvider>
)

export {TransactionReportWrapper}
