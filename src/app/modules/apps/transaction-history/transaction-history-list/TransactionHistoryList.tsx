import {useLayoutEffect} from 'react'
import {KTCard} from '../../../../../_metronic/helpers'
import {useLayout} from '../../../../../_metronic/layout/core'
import {TransactionHistoryListHeader} from './components/header/TransactionHistoryListHeader'
import {ListViewProvider, useListView} from './core/ListViewProvider'
import {QueryRequestProvider} from './core/QueryRequestProvider'
import {QueryResponseProvider} from './core/QueryResponseProvider'
import {TransactionHistoryTable} from './table/TransactionHistoryTable'
import {TransactionHistoryEditModal} from './transaction-history-edit-modal/TransactionHistoryEditModal'

const TransactionHistoryList = () => {
  const {itemIdForUpdate} = useListView()
  return (
    <>
      <KTCard>
        <TransactionHistoryListHeader />
        <TransactionHistoryTable />
      </KTCard>
      {itemIdForUpdate !== undefined && <TransactionHistoryEditModal />}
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

export {TransactionHistoryListWrapper}
