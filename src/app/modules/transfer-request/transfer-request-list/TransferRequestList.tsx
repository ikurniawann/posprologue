import { KTCard } from '@/_metronic/helpers'
import { ListViewProvider } from '../core/ListViewProvider'
import { QueryRequestProvider } from '../core/QueryRequestProvider'
import { QueryResponseProvider } from '../core/QueryResponseProvider'
import { TransferListHeader } from './components/header/TransferListHeader'
import { TransferRequestTable } from './table/TransferRequestTable'

const TransferRequestList = () => {
  return (
    <>
      <KTCard className='shadow-wit-2'>
        <TransferListHeader />
        <TransferRequestTable />
      </KTCard>
    </>
  )
}

const TransferRequestListWrapper = () => (
  <QueryRequestProvider>
    <QueryResponseProvider>
      <ListViewProvider>
        <TransferRequestList />
      </ListViewProvider>
    </QueryResponseProvider>
  </QueryRequestProvider>
)

export { TransferRequestListWrapper }

