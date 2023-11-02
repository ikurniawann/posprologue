import {FC} from 'react'
import {ProductByVariant} from '../../../core/_models'
import {ProductPriceCellItem} from '../../components/price/ProductPriceCellItem'

type Props = {
  product: ProductByVariant
}

const ProductPriceCell: FC<Props> = ({product}) => {
  return (
    <div className='w-100 h-100 min-w-200px'>
      <div className='d-flex flex-column align-items-center h-100'>
        {product.combination?.map((comb, i) => (
          <ProductPriceCellItem
            isEnd={i < (product.combination || []).length - 1}
            combination={comb}
          />
        ))}
      </div>
    </div>
  )
}

export {ProductPriceCell}
