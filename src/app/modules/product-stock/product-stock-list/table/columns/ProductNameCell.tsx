import {ProductByVariant} from '@/app/modules/product-price/core/_models'
import {FC} from 'react'

type Props = {
  product: ProductByVariant
}

const ProductNameCell: FC<Props> = ({product}) => {
  return <div className='d-flex align-items-center min-w-200px'>{product?.name || '-'}</div>
}

export {ProductNameCell}
