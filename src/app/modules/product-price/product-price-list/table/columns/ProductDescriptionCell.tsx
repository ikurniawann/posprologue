/* eslint-disable jsx-a11y/anchor-is-valid */
import {FC} from 'react'
import parse from 'html-react-parser'
import {Product} from '../../../core/_models'

type Props = {
  product: Product
}

const ProductDescriptionCell: FC<Props> = ({product}) => (
  <div className='d-flex align-items-center'>{parse(product?.description || '')}</div>
)

export {ProductDescriptionCell}
