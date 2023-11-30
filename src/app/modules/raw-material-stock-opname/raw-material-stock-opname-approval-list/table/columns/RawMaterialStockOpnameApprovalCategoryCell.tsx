import {FC} from 'react'
import {RawMaterialStockOpname} from '../../../core/_models'

type Props = {
  product: RawMaterialStockOpname
}

const RawMaterialStockOpnameApprovalCategoryCell: FC<Props> = ({product}) => {
  return <div className='d-flex align-items-center pe-5'>{product?.remark || '-'}</div>
}

export {RawMaterialStockOpnameApprovalCategoryCell}
