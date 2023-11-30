/* eslint-disable jsx-a11y/anchor-is-valid */
import {FC} from 'react'
import parse from 'html-react-parser'
import {RawMaterialStockOpname} from '../../../core/_models'

type Props = {
  product: RawMaterialStockOpname
}

const RawMaterialStockOpnameApprovalDescriptionCell: FC<Props> = ({product}) => (
  <div className='d-flex align-items-center'>{parse(product?.remark || '')}</div>
)

export {RawMaterialStockOpnameApprovalDescriptionCell}
