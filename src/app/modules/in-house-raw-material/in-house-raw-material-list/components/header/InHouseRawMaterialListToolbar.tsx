import {KTIcon} from '@/_metronic/helpers'
import {Link} from 'react-router-dom'
// import {useListView} from '../../../core/ListViewProvider'
import {InHouseRawMaterialListFilter} from './InHouseRawMaterialListFilter'

const InHouseRawMaterialListToolbar = () => {
  // const {setItemIdForUpdate} = useListView()
  const openAddUserModal = () => {
    // setItemIdForUpdate(null)
  }

  return (
    <div className='d-flex justify-content-end' data-kt-user-table-toolbar='base'>
      <InHouseRawMaterialListFilter />

      {/* begin::Add user */}
      <Link to='/raw-material/in-house-raw-material/add'>
        <button type='button' className='btn btn-primary'>
          <KTIcon iconName='plus' className='fs-2' />
          Add In House Raw Material
        </button>
      </Link>
      {/* end::Add user */}
    </div>
  )
}

export {InHouseRawMaterialListToolbar}
