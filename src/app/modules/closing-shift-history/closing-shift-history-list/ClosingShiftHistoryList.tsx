import { KTCard } from '../../../../_metronic/helpers'
import { ClosingShiftHistoryListHeader } from './components/header/ClosingShiftHistoryListHeader'
import { ListViewProvider, useListView } from './core/ListViewProvider'
import { QueryRequestProvider } from './core/QueryRequestProvider'
import { QueryResponseProvider } from './core/QueryResponseProvider'
import { ClosingShiftHistoryTable } from './table/ClosingShiftHistoryTable'

const ClosingShiftHistoryList = () => {

  return (
    <>
      <KTCard className='shadow-wit-2'>
        <ClosingShiftHistoryListHeader />
        <ClosingShiftHistoryTable />
      </KTCard>
    </>
  )
}

const ClosingShiftHistoryListWrapper = () => (
  <QueryRequestProvider>
    <QueryResponseProvider>
      <ListViewProvider>
        <ClosingShiftHistoryList />
      </ListViewProvider>
    </QueryResponseProvider>
  </QueryRequestProvider>
)

export { ClosingShiftHistoryListWrapper }

