import {ProductByVariant} from '@/app/modules/product-price/core/_models'
import {FC} from 'react'
import {ProductSellPriceCellItem} from '../../components/price/ProductCellPriceCellItem'

type Props = {
  product: ProductByVariant
}

const ProductSellPriceCell: FC<Props> = ({product}) => {
  return (
    <div className='w-100 h-100 min-w-200px'>
      <div className='d-flex flex-column align-items-center h-100'>
        {product.combination?.map((comb, i) => (
          <ProductSellPriceCellItem
            isEnd={i < (product.combination || []).length - 1}
            isMid={i > 0 && i < (product.combination || []).length - 1}
            combination={comb}
          />
        ))}
      </div>
    </div>
  )
}

export {ProductSellPriceCell}
