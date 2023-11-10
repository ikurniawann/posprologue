import {KTIcon} from '@/_metronic/helpers'
import {Link} from 'react-router-dom'
// import {useListView} from '../../../core/ListViewProvider'
import {TransferListFilter} from './TransferListFilter'

const TransferListToolbar = () => {
  //   const {setItemIdForUpdate} = useListView()
  const openAddUserModal = () => {
    // setItemIdForUpdate(null)
  }

  return (
    <div className='d-flex justify-content-end' data-kt-user-table-toolbar='base'>
      <TransferListFilter />

      {/* begin::Add user */}
      <Link to='/raw-material/transfer/receive/add'>
        <button type='button' className='btn btn-primary'>
          <KTIcon iconName='plus' className='fs-2' />
          Add Transfer
        </button>
      </Link>
      {/* end::Add user */}
    </div>
  )
}

export {TransferListToolbar}
