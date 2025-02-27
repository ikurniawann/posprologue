import {FC} from 'react'
import { Printer } from '../../../core/_models'

type Props = {
  product: Printer
}

const PrinterCategoryProductCell: FC<Props> = ({product}) => {
  return (
    <div className='d-flex flex-column justify-content-center min-w-200px'>
      {product.category_product?.length ? (
        <div className="d-flex flex-wrap gap-1">
          {product.category_product.map((item, index) => (
            <span 
              key={index}
              className="badge text-info bg-light-info me-1"
            >
              {item.name}
            </span>
          ))}
        </div>
      ) : (
        <span>-</span>
      )}
    </div>
  )
}

export {PrinterCategoryProductCell}
