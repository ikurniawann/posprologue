/* eslint-disable jsx-a11y/anchor-is-valid */
import {FC} from 'react'
import parse from 'html-react-parser'
import {Product} from '../../../core/_models'

type Props = {
  product: Product
}

const ProductDescriptionCell: FC<Props> = ({product}) => {
  if ((product?.description?.length || 0) > 200) {
    return (
      <div className='d-flex align-items-center'>
        {(product?.description || '').substring(0, 199)}...
      </div>
    )
  }

  return <div className='d-flex align-items-center'>{product?.description || ''}</div>
}

export {ProductDescriptionCell}
