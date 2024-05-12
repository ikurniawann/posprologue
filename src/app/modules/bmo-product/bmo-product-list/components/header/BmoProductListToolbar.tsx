import {KTIcon} from '@/_metronic/helpers'
import {Link} from 'react-router-dom'
// import {useListView} from '../../../core/ListViewProvider'
import {BmoProductListFilter} from './BmoProductListFilter'

const BmoProductListToolbar = () => {
  // const {setItemIdForUpdate} = useListView()
  const openAddUserModal = () => {
    // setItemIdForUpdate(null)
  }

  return (
    <div className='d-flex justify-content-end' data-kt-user-table-toolbar='base'>
      <BmoProductListFilter />

      {/* begin::Add user */}
      <Link to='/product/bill-of-material/add'>
        <button type='button' className='btn btn-primary'>
          <KTIcon iconName='plus' className='fs-2' />
          Add Product Bill of Material
        </button>
      </Link>
      {/* end::Add user */}
    </div>
  )
}

export {BmoProductListToolbar}
