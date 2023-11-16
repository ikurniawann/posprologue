import { KTCard } from '@/_metronic/helpers'
import { ListViewProvider } from '../core/ListViewProvider'
import { QueryRequestProvider } from '../core/QueryRequestProvider'
import { QueryResponseProvider } from '../core/QueryResponseProvider'
import { TransferListHeader } from './components/header/TransferListHeader'
import { TransferReceiveTable } from './table/TransferReceiveTable'

const TransferReceiveList = () => {
  return (
    <>
      <KTCard className='shadow-wit-2'>
        <TransferListHeader />
        <TransferReceiveTable />
      </KTCard>
    </>
  )
}

const TransferReceiveListWrapper = () => (
  <QueryRequestProvider>
    <QueryResponseProvider>
      <ListViewProvider>
        <TransferReceiveList />
      </ListViewProvider>
    </QueryResponseProvider>
  </QueryRequestProvider>
)

export { TransferReceiveListWrapper }

