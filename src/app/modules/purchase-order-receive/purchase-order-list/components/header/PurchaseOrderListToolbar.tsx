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

      {/* begin::Add user */}
      <Link to='/raw-material/purchase-order/receive/add'>
        <button type='button' className='btn btn-primary'>
          <KTIcon iconName='plus' className='fs-2' />
          Add Receive
        </button>
      </Link>
      {/* end::Add user */}
    </div>
  )
}

export {PurchaseOrderListToolbar}
