import {KTCard} from '@/_metronic/helpers'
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

export {PurchaseOrderList}
