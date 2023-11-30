import {RawMaterialStockOpnameApprovalListSearchComponent} from './RawMaterialStockOpnameApprovalListSearchComponent'
import { RawMaterialStockOpnameApprovalFilter } from './RawMaterialStockOpnameApprovalFilter'
import { Link } from 'react-router-dom'
import { RawMaterialStockOpnameApprovalListToolbar } from '@/app/modules/raw-material-stock-opname/raw-material-stock-opname-approval-list/components/header/RawMaterialStockOpnameApprovalListToolbar'

const RawMaterialStockOpnameApprovalListHeader = () => {
  return (
    <div className='card-header border-0 pt-6'>
      <div className='d-flex col-12 justify-content-between'>
        <RawMaterialStockOpnameApprovalListToolbar />
        <div className='card-toolbar'>
          <RawMaterialStockOpnameApprovalFilter />
        </div>
      </div>
    </div>
  )
}

export {RawMaterialStockOpnameApprovalListHeader}
