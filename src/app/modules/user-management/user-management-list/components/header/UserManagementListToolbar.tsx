import { Link } from 'react-router-dom'
import { KTIcon } from '../../../../../../_metronic/helpers'

const UserManagementListToolbar = () => {
  return (
    <div className='d-flex justify-content-end' data-kt-user-table-toolbar='base'>
      <Link to='/user-management/user-management/add' className='link-primary'>
        <button type='button' className='btn btn-primary ms-5'>
          <KTIcon iconName='plus' className='fs-2' />
          Add User Management
        </button>
      </Link>
    </div>
  )
}

export { UserManagementListToolbar }

