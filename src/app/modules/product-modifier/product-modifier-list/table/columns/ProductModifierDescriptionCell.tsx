/* eslint-disable jsx-a11y/anchor-is-valid */
import {FC} from 'react'
import parse from 'html-react-parser'
import { ProductModifier } from '@/app/modules/product-modifier/core/_models'

type Props = {
  product: ProductModifier
}

const ProductModifierDescriptionCell: FC<Props> = ({product}) => {
  if ((product?.name?.length || 0) > 200) {
    return (
      <div className='d-flex align-items-center'>
        {parse((product?.name || '').substring(0, 199))}...
      </div>
    )
  }

  return <div className='d-flex align-items-center'>{parse(product?.name || '')}</div>
}

export {ProductModifierDescriptionCell}
