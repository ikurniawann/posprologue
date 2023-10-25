import {FC} from 'react'
import {Product} from '../../../core/_models'

type Props = {
  product: Product
}

const ProductCategoryCell: FC<Props> = ({product}) => {
  return <div className='d-flex align-items-center'>{product?.category?.name || '-'}</div>
}

export {ProductCategoryCell}
