import { KTIcon } from '@/_metronic/helpers'
import { Link } from 'react-router-dom'
// import {useListView} from '../../../core/ListViewProvider'
import { StoreRequestListFilter } from './StoreRequestListFilter'

const StoreRequestListToolbar = () => {
  //   const {setItemIdForUpdate} = useListView()
  const openAddUserModal = () => {
    // setItemIdForUpdate(null)
  }

  return (
    <div className='d-flex justify-content-end' data-kt-user-table-toolbar='base'>
      <StoreRequestListFilter />

      {/* begin::Add user */}
      <Link to='/raw-material/store-request/request/add'>
        <button type='button' className='btn btn-primary'>
          <KTIcon iconName='plus' className='fs-2' />
          Add Store Request
        </button>
      </Link>
      {/* end::Add user */}
    </div>
  )
}

export { StoreRequestListToolbar }
