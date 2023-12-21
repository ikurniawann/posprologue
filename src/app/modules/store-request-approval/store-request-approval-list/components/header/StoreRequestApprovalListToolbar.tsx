// import {useListView} from '../../../core/ListViewProvider'
import { StoreRequestApprovalListFilter } from './StoreRequestApprovalListFilter'

const StoreRequestApprovalListToolbar = () => {
  //   const {setItemIdForUpdate} = useListView()
  const openAddUserModal = () => {
    // setItemIdForUpdate(null)
  }

  return (
    <div className='d-flex justify-content-end' data-kt-user-table-toolbar='base'>
      <StoreRequestApprovalListFilter />

      {/* begin::Add user */}
      {/* <Link to='/raw-material/store-request/approval/add'>
        <button type='button' className='btn btn-primary'>
          <KTIcon iconName='plus' className='fs-2' />
          Add Approval Store Request
        </button>
        s
      </Link> */}
      {/* end::Add user */}
    </div>
  )
}

export { StoreRequestApprovalListToolbar }

