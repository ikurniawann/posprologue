import {Link} from 'react-router-dom'
import {KTIcon} from '@/_metronic/helpers'
import {useListView} from '../../../core/ListViewProvider'
import {RawMaterialCategoryListFilter} from './RawMaterialCategoryListFilter'

const RawMaterialCategoryListToolbar = ({searchName, onSearchNameChange}) => {
  const {setItemIdForUpdate} = useListView()
  const openAddUserModal = () => {
    setItemIdForUpdate(null)
  }

  return (
    <div className='d-flex justify-content-end' data-kt-user-table-toolbar='base'>
      <RawMaterialCategoryListFilter
        searchName={searchName}
        onSearchNameChange={onSearchNameChange}
      />

      {/* begin::Add Raw Material */}
      <Link to='/master-data/raw-material/category/add'>
        <button type='button' className='btn btn-primary'>
          <KTIcon iconName='plus' className='fs-2' />
          Add Raw Material Category
        </button>
      </Link>
      {/* end::Add Raw Material */}
    </div>
  )
}

export {RawMaterialCategoryListToolbar}
