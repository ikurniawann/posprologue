import {KTIcon} from '@/_metronic/helpers'
import {Link} from 'react-router-dom'
// import {useListView} from '../../../core/ListViewProvider'
import {BmoRawMaterialListFilter} from './BmoRawMaterialListFilter'

const BmoRawMaterialListToolbar = () => {
  // const {setItemIdForUpdate} = useListView()
  const openAddUserModal = () => {
    // setItemIdForUpdate(null)
  }

  return (
    <div className='d-flex justify-content-end' data-kt-user-table-toolbar='base'>
      <BmoRawMaterialListFilter />

      {/* begin::Add user */}
      <Link to='/raw-material/bmo-raw-material/add'>
        <button type='button' className='btn btn-primary'>
          <KTIcon iconName='plus' className='fs-2' />
          Add Raw Material Bill of Material
        </button>
      </Link>
      {/* end::Add user */}
    </div>
  )
}

export {BmoRawMaterialListToolbar}
