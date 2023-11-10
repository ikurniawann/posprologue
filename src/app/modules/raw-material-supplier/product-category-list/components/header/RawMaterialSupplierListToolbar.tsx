import {KTIcon} from '@/_metronic/helpers'
import {Link} from 'react-router-dom'
import {useListView} from '../../../core/ListViewProvider'
import {RawMaterialSupplierListFilter} from './RawMaterialSupplierListFilter'

const RawMaterialSupplierListToolbar = () => {
  const {setItemIdForUpdate} = useListView()
  const openAddUserModal = () => {
    setItemIdForUpdate(null)
  }

  return (
    <div className='d-flex justify-content-end' data-kt-user-table-toolbar='base'>
      <RawMaterialSupplierListFilter />

      {/* begin::Add user */}
      <Link to='/raw-material/purchase-order/supplier/add'>
        <button type='button' className='btn btn-primary'>
          <KTIcon iconName='plus' className='fs-2' />
          Add Supplier
        </button>
      </Link>
      {/* end::Add user */}
    </div>
  )
}

export {RawMaterialSupplierListToolbar}
