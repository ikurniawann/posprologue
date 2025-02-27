import { TableManagementGroupListSearchComponent } from './TableManagementGroupListSearchComponent'
import { TableManagementGroupListToolbar } from './TableManagementGroupListToolbar'

const TableManagementGroupListHeader = () => {
  return (
    <div className='card-header border-0 pt-6'>
      <TableManagementGroupListSearchComponent />
      <div className='card-toolbar'>
        <TableManagementGroupListToolbar />
      </div>
    </div>
  )
}

export { TableManagementGroupListHeader }

