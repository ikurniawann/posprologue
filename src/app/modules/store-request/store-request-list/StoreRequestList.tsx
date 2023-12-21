import {KTCard} from '@/_metronic/helpers'
import {ListViewProvider} from '../core/ListViewProvider'
import {QueryRequestProvider} from '../core/QueryRequestProvider'
import {QueryResponseProvider} from '../core/QueryResponseProvider'
import {StoreRequestListHeader} from './components/header/StoreRequestListHeader'
import {StoreRequestTable} from './table/StoreRequestTable'

const StoreRequestList = () => {
  return (
    <>
      <KTCard>
        <StoreRequestListHeader />
        <StoreRequestTable />
      </KTCard>
    </>
  )
}

const StoreRequestListWrapper = () => {
  return (
    <>
      <QueryRequestProvider>
        <QueryResponseProvider>
          <ListViewProvider>
            <StoreRequestList />
          </ListViewProvider>
        </QueryResponseProvider>
      </QueryRequestProvider>
    </>
  )
}

export {StoreRequestListWrapper}
