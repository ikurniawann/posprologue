import { KTCard } from '@/_metronic/helpers'
import { ListViewProvider } from '../core/ListViewProvider'
import { QueryRequestProvider } from '../core/QueryRequestProvider'
import { QueryResponseProvider } from '../core/QueryResponseProvider'
import { StoreRequestReceiveListHeader } from './components/header/StoreRequestReceiveListHeader'
import { StoreRequestReceiveTable } from './table/StoreRequestReceiveTable'

const StoreRequestReceiveList = () => {
  return (
    <>
      <KTCard className='shadow-wit-2'>
        <StoreRequestReceiveListHeader />
        <StoreRequestReceiveTable />
      </KTCard>
    </>
  )
}

const StoreRequestReceiveListWrapper = () => (
  <QueryRequestProvider>
    <QueryResponseProvider>
      <ListViewProvider>
        <StoreRequestReceiveList />
      </ListViewProvider>
    </QueryResponseProvider>
  </QueryRequestProvider>
)

export { StoreRequestReceiveListWrapper }

