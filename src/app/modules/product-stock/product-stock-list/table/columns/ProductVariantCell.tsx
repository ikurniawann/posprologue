import {ProductByVariant} from '@/app/modules/product-price/core/_models'
import {FC} from 'react'

type Props = {
  product: ProductByVariant
}

const ProductVariantCell: FC<Props> = ({product}) => {
  return (
    <div className='position-absolute left-0 right-0 top-0 bottom-0 w-100 h-100'>
      <div className='d-flex flex-column align-items-center h-100'>
        {product.combination?.map((comb, i) => {
          if (i < (product.combination || []).length - 1) {
            return (
              <div
                key={comb.sku}
                className='border-bottom-dashed w-100 py-3 d-flex flex-column justify-content-center'
                style={{borderColor: '#ccc', borderWidth: '1px', flex: 1}}
              >
                <span>{comb.variant?.map((x) => x.variant).join(' - ')}</span>
                <span className='text-muted'>{comb.sku}</span>
              </div>
            )
          }
          return (
            <div
              key={comb.sku}
              className='w-100 py-3 d-flex flex-column justify-content-center'
              style={{flex: 1}}
            >
              <span>{comb.variant?.map((x) => x.variant).join(' - ')}</span>
              <span className='text-muted'>{comb.sku}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export {ProductVariantCell}
