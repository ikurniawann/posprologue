import {KTIcon} from '@/_metronic/helpers'
import {Link} from 'react-router-dom'

const SidebarListToolbar = () => {
  return (
    <div className='d-flex justify-content-end' data-kt-user-table-toolbar='base'>
      {/* begin::Add user */}
      <Link to='/master-data/sidebar/add'>
        <button type='button' className='btn btn-primary'>
          <KTIcon iconName='plus' className='fs-2' />
          Add Sidebar
        </button>
      </Link>
      {/* end::Add user */}
    </div>
  )
}

export {SidebarListToolbar}
