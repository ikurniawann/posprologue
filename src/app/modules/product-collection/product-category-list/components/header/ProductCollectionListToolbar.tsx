import {KTIcon} from '@/_metronic/helpers'
import {Link} from 'react-router-dom'
import {useListView} from '../../../core/ListViewProvider'
import {ProductCollectionListFilter} from './ProductCollectionListFilter'

const ProductCollectionListToolbar = () => {
  const {setItemIdForUpdate} = useListView()
  const openAddUserModal = () => {
    setItemIdForUpdate(null)
  }

  return (
    <div className='d-flex justify-content-end' data-kt-user-table-toolbar='base'>
      <ProductCollectionListFilter />

      {/* begin::Add user */}
      <Link to='/master-data/product/collection/add'>
        <button type='button' className='btn btn-primary'>
          <KTIcon iconName='plus' className='fs-2' />
          Add Collection
        </button>
      </Link>
      {/* end::Add user */}
    </div>
  )
}

export {ProductCollectionListToolbar}
