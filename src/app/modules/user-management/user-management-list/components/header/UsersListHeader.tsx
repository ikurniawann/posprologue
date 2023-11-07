import { useListView } from '../../core/ListViewProvider'
import FilterUserManagement from './FilterUserManagement'
import { UserManagementListToolbar } from './UserListToolbar'

const UserManagementListHeader = () => {
  const {selected} = useListView()
  return (
    <div className='card-header border-0 pt-6'>
      <FilterUserManagement />
      {/* begin::Card toolbar */}
      <div className='card-toolbar'>
        <UserManagementListToolbar />
      </div>
      {/* end::Card toolbar */}
    </div>
  )
}

export { UserManagementListHeader }

