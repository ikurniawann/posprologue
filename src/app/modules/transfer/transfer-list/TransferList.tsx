import {KTCard} from '@/_metronic/helpers'
import {TransferListHeader} from './components/header/TransferListHeader'
import {TransferTable} from './table/TransferTable'
import { QueryRequestProvider } from '../core/QueryRequestProvider'
import { QueryResponseProvider } from '../core/QueryResponseProvider'
import { ListViewProvider } from '../core/ListViewProvider'

const TransferList = () => {
  return (
    <>
      <KTCard className='shadow-wit-2'>
        <TransferListHeader />
        <TransferTable />
      </KTCard>
    </>
  )
}

const TransferListWrapper = () => (
  <QueryRequestProvider>
    <QueryResponseProvider>
      <ListViewProvider>
        <TransferList />
      </ListViewProvider>
    </QueryResponseProvider>
  </QueryRequestProvider>
)

export { TransferListWrapper }
