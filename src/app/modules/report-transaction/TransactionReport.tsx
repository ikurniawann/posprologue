import { useRef } from 'react'
import { ListViewProvider } from '../transaction-history/transaction-history-list/core/ListViewProvider'
import { QueryRequestProvider } from '../transaction-history/transaction-history-list/core/QueryRequestProvider'
import { QueryResponseProvider } from '../transaction-history/transaction-history-list/core/QueryResponseProvider'
import { TransactionReportInvoice } from './report-transaction-invoice/TransactionReportInvoice'
import { TransactionReportHeader } from './report-transaction-invoice/components/header/TransactionReportHeader'
import { ReportTransactionProvider } from './core/RequestProvider'


const TransactionReport = () => {

  return (
    <>
      <TransactionReportHeader />
      <TransactionReportInvoice />
    </>
  )
}

const TransactionReportWrapper = () => (
  <ReportTransactionProvider>
    <QueryRequestProvider>
      <QueryResponseProvider>
        <ListViewProvider>
          <TransactionReport />
        </ListViewProvider>
      </QueryResponseProvider>
    </QueryRequestProvider>
  </ReportTransactionProvider>
)

export { TransactionReportWrapper }
