import { ProductModifier } from '@/app/modules/product-modifier/core/_models'
import {FC} from 'react'

type Props = {
  product: ProductModifier
}

const ProductModifierCategoryCell: FC<Props> = ({product}) => {
  return <div className='d-flex align-items-center'>{product?.name || '-'}</div>
}

export {ProductModifierCategoryCell}
