import {KTIcon} from '@/_metronic/helpers'
import {Link} from 'react-router-dom'
// import {useListView} from '../../../core/ListViewProvider'
import {ProductionRawMaterialInHouseListFilter} from './ProductionRawMaterialInHouseListFilter'

const ProductionRawMaterialInHouseListToolbar = () => {
  // const {setItemIdForUpdate} = useListView()
  const openAddUserModal = () => {
    // setItemIdForUpdate(null)
  }

  return (
    <div className='d-flex justify-content-end' data-kt-user-table-toolbar='base'>
      <ProductionRawMaterialInHouseListFilter />

      {/* begin::Add user */}
      <Link to='/raw-material/production-raw-material-in-house/add'>
        <button type='button' className='btn btn-primary'>
          <KTIcon iconName='plus' className='fs-2' />
          Add Production Raw Material
        </button>
      </Link>
      {/* end::Add user */}
    </div>
  )
}

export {ProductionRawMaterialInHouseListToolbar}
