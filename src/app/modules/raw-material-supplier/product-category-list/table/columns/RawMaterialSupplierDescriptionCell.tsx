/* eslint-disable jsx-a11y/anchor-is-valid */
import {FC} from 'react'
import {ProductCategory} from '../../../core/_models'
import parse from 'html-react-parser'

type Props = {
  category: ProductCategory
}

const RawMaterialSupplierDescriptionCell: FC<Props> = ({category}) => (
  <div className='d-flex align-items-center'>{parse(category?.description || '')}</div>
)

export {RawMaterialSupplierDescriptionCell}
