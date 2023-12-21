import { KTCard } from '@/_metronic/helpers'
import { ListViewProvider } from '../core/ListViewProvider'
import { QueryRequestProvider } from '../core/QueryRequestProvider'
import { QueryResponseProvider } from '../core/QueryResponseProvider'
import { StoreRequestTransferListHeader } from './components/header/StoreRequestTransferListHeader'
import { StoreRequestTransferTable } from './table/StoreRequestTransferTable'

const StoreRequestTransferList = () => {
  return (
    <>
      <KTCard className='shadow-wit-2'>
        <StoreRequestTransferListHeader />
        <StoreRequestTransferTable />
      </KTCard>
    </>
  )
}

const StoreRequestTransferListWrapper = () => (
  <QueryRequestProvider>
    <QueryResponseProvider>
      <ListViewProvider>
        <StoreRequestTransferList />
      </ListViewProvider>
    </QueryResponseProvider>
  </QueryRequestProvider>
)

export { StoreRequestTransferListWrapper }

