import FilterUserManagement from './FilterUserManagement'
import { UserManagementListToolbar } from './UserManagementListToolbar'

const UserManagementListHeader = () => {
  return (
    <div className='card-header border-0 pt-6'>
      <div></div>
      <div className='card-toolbar'>
        <FilterUserManagement />
        <UserManagementListToolbar />
      </div>
    </div>
  )
}

export { UserManagementListHeader }

