import {KTIcon} from '@/_metronic/helpers'
import {Link} from 'react-router-dom'
import {useListView} from '../../../core/ListViewProvider'
import {OutletListFilter} from './OutletListFilter'

const OutletListToolbar = () => {
  const {setItemIdForUpdate} = useListView()
  const openAddUserModal = () => {
    setItemIdForUpdate(null)
  }

  return (
    <div className='d-flex justify-content-end' data-kt-user-table-toolbar='base'>
      <OutletListFilter />

      {/* begin::Add Outlet */}
      <Link to='/master-data/outlet/add' className='link-primary'>
        <button type='button' className='btn btn-primary ms-5'>
          <KTIcon iconName='plus' className='fs-2' />
          Add Outlet
        </button>
      </Link>
      {/* end::Add Outlet */}
    </div>
  )
}

export {OutletListToolbar}
