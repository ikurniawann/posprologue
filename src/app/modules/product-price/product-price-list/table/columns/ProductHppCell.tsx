import {FC} from 'react'
import {ProductByVariant} from '../../../core/_models'
import {ProductHppCellItem} from '../../components/price/ProductHppCellItem'

type Props = {
  product: ProductByVariant
}

const ProductHppCell: FC<Props> = ({product}) => {
  return (
    <div className='w-100 h-100 min-w-200px'>
      <div className='d-flex flex-column align-items-center h-100'>
        {product.combination?.map((comb, i) => (
          <ProductHppCellItem
            isEnd={i < (product.combination || []).length - 1}
            combination={comb}
          />
        ))}
      </div>
    </div>
  )
}

export {ProductHppCell}
