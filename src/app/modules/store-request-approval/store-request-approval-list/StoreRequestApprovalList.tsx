import {KTCard} from '@/_metronic/helpers'
import {ListViewProvider} from '../core/ListViewProvider'
import {QueryRequestProvider} from '../core/QueryRequestProvider'
import {QueryResponseProvider} from '../core/QueryResponseProvider'
import { StoreRequestApprovalListHeader } from './components/header/StoreRequestApprovalListHeader'
import { StoreRequestApprovalTable } from './table/StoreRequestApprovalTable'

const StoreRequestApprovalList = () => {
  return (
    <>
      <KTCard>
        <StoreRequestApprovalListHeader />
        <StoreRequestApprovalTable />
      </KTCard>
    </>
  )
}

const StoreRequestApprovalListWrapper = () => {
  return (
    <>
      <QueryRequestProvider>
        <QueryResponseProvider>
          <ListViewProvider>
            <StoreRequestApprovalList />
          </ListViewProvider>
        </QueryResponseProvider>
      </QueryRequestProvider>
    </>
  )
}

export {StoreRequestApprovalListWrapper}
