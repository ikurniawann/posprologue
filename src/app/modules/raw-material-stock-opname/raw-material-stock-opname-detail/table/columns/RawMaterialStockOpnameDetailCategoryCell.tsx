import {FC} from 'react'
import {Product} from '../../../core/_models'

type Props = {
  product: Product
}

const RawMaterialStockOpnameDetailCategoryCell: FC<Props> = ({product}) => {
  return <div className='d-flex align-items-center pe-5'>{product?.category?.name || '-'}</div>
}

export {RawMaterialStockOpnameDetailCategoryCell}
