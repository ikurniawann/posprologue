import {KTCard} from '@/_metronic/helpers'
import {ListViewProvider} from '../core/ListViewProvider'
import {QueryRequestProvider} from '../core/QueryRequestProvider'
import {QueryResponseProvider} from '../core/QueryResponseProvider'
import {PurchaseOrderListHeader} from './components/header/PurchaseOrderListHeader'
import {PurchaseOrderTable} from './table/PurchaseOrderTable'

const PurchaseOrderList = () => {
  return (
    <>
      <KTCard>
        <PurchaseOrderListHeader />
        <PurchaseOrderTable />
      </KTCard>
    </>
  )
}

const PurchaseOrderListWrapper = () => {
  return (
    <>
      <QueryRequestProvider>
        <QueryResponseProvider>
          <ListViewProvider>
            <PurchaseOrderList />
          </ListViewProvider>
        </QueryResponseProvider>
      </QueryRequestProvider>
    </>
  )
}

export {PurchaseOrderListWrapper}
