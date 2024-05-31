import {FC} from 'react'
import {Product, ProductByVariant} from '../../../core/_models'

type Props = {
  product: any
}

const ProductFavoriteCell: FC<Props> = ({product}) => {
  return (
    <div className='d-flex flex-column justify-content-center min-w-200px'>
      <span>{product.collection ? product?.collection.map((item) => item.name + ", ") : '-'}</span>
    </div>
  )
}

export {ProductFavoriteCell}
