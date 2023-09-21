import { useLayoutEffect } from 'react'
import { KTCard } from '../../../../../_metronic/helpers'
import { useLayout } from '../../../../../_metronic/layout/core'
import { TransactionHistoryListHeader } from './components/header/TransactionHistoryListHeader'
import { ListViewProvider, useListView } from './core/ListViewProvider'
import { QueryRequestProvider } from './core/QueryRequestProvider'
import { QueryResponseProvider } from './core/QueryResponseProvider'
import { TransactionHistoryTable } from './table/TransactionHistoryTable'
import { TransactionHistoryEditModal } from './transaction-history-edit-modal/TransactionHistoryEditModal'
import { ToolbarWrapper } from '../../../../../_metronic/layout/components/toolbar'

const TransactionHistoryList = () => {
  const {itemIdForUpdate} = useListView()
  const {config, updateConfig} = useLayout()

  useLayoutEffect(() => {
    updateConfig({
      ...config,
      app: {
        ...config.app,
        toolbar: {
          ...config.app?.toolbar,
          daterangepickerButton: false,
          filterButton: false,
          primaryButton: false,
        },
      },
    })
  }, [])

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

export { TransactionHistoryListWrapper }

