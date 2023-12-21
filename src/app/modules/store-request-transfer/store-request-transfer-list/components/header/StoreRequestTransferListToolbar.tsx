import { KTIcon } from '@/_metronic/helpers'
import { Link } from 'react-router-dom'
// import {useListView} from '../../../core/ListViewProvider'
import { StoreRequestTransferListFilter } from './StoreRequestTransferListFilter'

const StoreRequestTransferListToolbar = () => {
  //   const {setItemIdForUpdate} = useListView()
  const openAddUserModal = () => {
    // setItemIdForUpdate(null)
  }

  return (
    <div className='d-flex justify-content-end' data-kt-user-table-toolbar='base'>
      <StoreRequestTransferListFilter />

      {/* begin::Add user */}
      {/* <Link to='/raw-material/transfer/add'>
        <button type='button' className='btn btn-primary'>
          <KTIcon iconName='plus' className='fs-2' />
          Add Transfer
        </button>
      </Link> */}
      {/* end::Add user */}
    </div>
  )
}

export { StoreRequestTransferListToolbar }

