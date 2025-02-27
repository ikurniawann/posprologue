import { TableManagementOutletListSearchComponent } from './TableManagementOutletListSearchComponent'
import { TableManagementOutletListToolbar } from './TableManagementOutletListToolbar'

const TableManagementOutletListHeader = () => {
  return (
    <div className='card-header border-0 pt-6'>
      <TableManagementOutletListSearchComponent />
      <div className='card-toolbar'>
        <TableManagementOutletListToolbar />
      </div>
    </div>
  )
}

export { TableManagementOutletListHeader }

