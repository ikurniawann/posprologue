import {FC} from 'react'
import {Product, ProductByVariant} from '../../../core/_models'

type Props = {
  product: ProductByVariant
}

const ProductNameCell: FC<Props> = ({product}) => {
  return <div className='d-flex align-items-center min-w-200px'>{product?.name || '-'}</div>
}

export {ProductNameCell}
