import {FC} from 'react'
import {ProductByVariant} from '../../../core/_models'
import {ProductDiscountCellItem} from '../../components/price/ProductDiscountCellItem'

type Props = {
  product: ProductByVariant
}

const ProductDiscountCell: FC<Props> = ({product}) => {
  return (
    <div className='w-100 h-100 min-w-200px'>
      <div className='d-flex flex-column align-items-center h-100'>
        {product.combination?.map((comb, i) => (
          <ProductDiscountCellItem
            isEnd={i < (product.combination || []).length - 1}
            combination={comb}
          />
        ))}
      </div>
    </div>
  )
}

export {ProductDiscountCell}
