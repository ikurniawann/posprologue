import {FC} from 'react'
import {ProductByVariant} from '../../../core/_models'

type Props = {
  product: ProductByVariant
}

const ProductCategoryCell: FC<Props> = ({product}) => {
  return <div className='d-flex align-items-center'>{product?.category?.name || '-'}</div>
}

export {ProductCategoryCell}
