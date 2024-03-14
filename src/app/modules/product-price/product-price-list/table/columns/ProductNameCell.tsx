import {FC} from 'react'
import {Product, ProductByVariant} from '../../../core/_models'

type Props = {
  product: any
}

const ProductNameCell: FC<Props> = ({product}) => {
  return (
    <div className='d-flex flex-column justify-content-center min-w-200px'>
      <span>{product?.name || '-'}</span>
      <span className='text-muted'>{product?.category?.name || '-'}</span>
    </div>
  )
}

export {ProductNameCell}
