import FilterUserManagement from './FilterUserManagement'
import { UserManagementListToolbar } from './UserManagementListToolbar'

const UserManagementListHeader = () => {
  return (
    <div className='card-header border-0 pt-6'>
      <FilterUserManagement />
      <div className='card-toolbar'>
        <UserManagementListToolbar />
      </div>
    </div>
  )
}

export { UserManagementListHeader }

