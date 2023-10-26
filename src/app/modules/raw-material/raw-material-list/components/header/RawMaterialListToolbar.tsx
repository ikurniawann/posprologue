import {Link} from 'react-router-dom'
import {KTIcon} from '@/_metronic/helpers'
import {useListView} from '../../../core/ListViewProvider'
import {RawMaterialListFilter} from './RawMaterialListFilter'

const RawMaterialListToolbar = ({searchName, onSearchNameChange}) => {
  const {setItemIdForUpdate} = useListView()
  const openAddUserModal = () => {
    setItemIdForUpdate(null)
  }

  return (
    <div className='d-flex justify-content-end' data-kt-user-table-toolbar='base'>
      <RawMaterialListFilter searchName={searchName} onSearchNameChange={onSearchNameChange} />

      {/* begin::Add Raw Material */}
      <Link to='/master-data/raw-material/add'>
        <button type='button' className='btn btn-primary'>
          <KTIcon iconName='plus' className='fs-2' />
          Add Raw Material
        </button>
      </Link>
      {/* end::Add Raw Material */}
    </div>
  )
}

export {RawMaterialListToolbar}
