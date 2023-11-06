import {PurchaseOrderListSearchComponent} from './PurchaseOrderListSearchComponent'
import {PurchaseOrderListToolbar} from './PurchaseOrderListToolbar'

const PurchaseOrderListHeader = () => {
  return (
    <div className='card-header border-0 pt-6'>
      <PurchaseOrderListSearchComponent />
      <div className='card-toolbar'>
        <PurchaseOrderListToolbar />
      </div>
    </div>
  )
}

export {PurchaseOrderListHeader}
