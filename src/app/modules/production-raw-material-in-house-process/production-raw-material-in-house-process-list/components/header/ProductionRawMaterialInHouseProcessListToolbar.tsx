import {KTIcon} from '@/_metronic/helpers'
import {Link} from 'react-router-dom'
// import {useListView} from '../../../core/ListViewProvider'
import {ProductionRawMaterialInHouseProcessListFilter} from './ProductionRawMaterialInHouseProcessListFilter'

const ProductionRawMaterialInHouseProcessListToolbar = () => {
  // const {setItemIdForUpdate} = useListView()
  const openAddUserModal = () => {
    // setItemIdForUpdate(null)
  }

  return (
    <div className='d-flex justify-content-end' data-kt-user-table-toolbar='base'>
      <ProductionRawMaterialInHouseProcessListFilter />

      {/* begin::Add user */}
      {/* <Link to='/master-data/product/category/add'>
        <button type='button' className='btn btn-primary'>
          <KTIcon iconName='plus' className='fs-2' />
          Add Production Raw Material Process
        </button>
      </Link> */}
      {/* end::Add user */}
    </div>
  )
}

export {ProductionRawMaterialInHouseProcessListToolbar}
