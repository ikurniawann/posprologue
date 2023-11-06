import {KTIcon} from '@/_metronic/helpers'
import {Link} from 'react-router-dom'
// import {useListView} from '../../../core/ListViewProvider'
import {PurchaseOrderListFilter} from './PurchaseOrderListFilter'

const PurchaseOrderListToolbar = () => {
  //   const {setItemIdForUpdate} = useListView()
  const openAddUserModal = () => {
    // setItemIdForUpdate(null)
  }

  return (
    <div className='d-flex justify-content-end' data-kt-user-table-toolbar='base'>
      <PurchaseOrderListFilter />
    </div>
  )
}

export {PurchaseOrderListToolbar}
