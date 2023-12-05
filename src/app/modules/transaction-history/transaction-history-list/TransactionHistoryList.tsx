import { KTCard } from '../../../../_metronic/helpers'
import { TransactionHistoryListHeader } from './components/header/TransactionHistoryListHeader'
import { ListViewProvider, useListView } from './core/ListViewProvider'
import { QueryRequestProvider } from './core/QueryRequestProvider'
import { QueryResponseProvider } from './core/QueryResponseProvider'
import { TransactionHistoryTable } from './table/TransactionHistoryTable'

const TransactionHistoryList = () => {
  const {itemIdForUpdate} = useListView()

  return (
    <>
      <KTCard className='shadow-wit-2'>
        <TransactionHistoryListHeader />
        <TransactionHistoryTable />
      </KTCard>
    </>
  )
}

const TransactionHistoryListWrapper = () => (
  <QueryRequestProvider>
    <QueryResponseProvider>
      <ListViewProvider>
        <TransactionHistoryList />
      </ListViewProvider>
    </QueryResponseProvider>
  </QueryRequestProvider>
)

export { TransactionHistoryListWrapper }

