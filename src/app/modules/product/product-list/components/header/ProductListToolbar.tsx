import {Link} from 'react-router-dom'
import {KTIcon} from '@/_metronic/helpers'
import {useListView} from '../../../core/ListViewProvider'
import {ProductListFilter} from './ProductListFilter'

const ProductListToolbar = () => {
  const {setItemIdForUpdate} = useListView()
  const openAddUserModal = () => {
    setItemIdForUpdate(null)
  }

  return (
    <div className='d-flex justify-content-end' data-kt-user-table-toolbar='base'>
      <ProductListFilter />

      {/* begin::Add user */}
      <Link to='/master-data/product/add' reloadDocument>
        <button type='button' className='btn btn-primary'>
          <KTIcon iconName='plus' className='fs-2' />
          Add Product
        </button>
      </Link>
      {/* end::Add user */}
    </div>
  )
}

export {ProductListToolbar}
