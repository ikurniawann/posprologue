import {FC} from 'react'
import { Printer } from '../../../core/_models'

type Props = {
  product: Printer
}

const PrinterCategoryProductCell: FC<Props> = ({product}) => {
  return (
    <div className='d-flex flex-column justify-content-center min-w-200px'>
      <span>{product.category_product ? product?.category_product.map((item) => item.name + ", ") : '-'}</span>
    </div>
  )
}

export {PrinterCategoryProductCell}
