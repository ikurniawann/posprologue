import {FC} from 'react'
import {ProductByVariant} from '../../../core/_models'

type Props = {
  product: ProductByVariant
}

const ProductVariantCell: FC<Props> = ({product}) => {
  return (
    <div className='d-flex flex-column align-items-center h-100' style={{flexGrow: 1}}>
      {product.combination?.map((comb, i) => {
        if (i === 0) {
          return (
            <div
              key={comb.sku}
              className='border-bottom-dashed w-100 py-3 d-flex flex-column'
              style={{borderColor: '#ccc', borderWidth: '1px'}}
            >
              <span>{comb.variant?.map((x) => x.variant).join(' - ')}</span>
              <span className='text-muted'>{comb.sku}</span>
            </div>
          )
        }

        return (
          <div key={comb.sku} className='w-100 py-3 d-flex flex-column'>
            <span>{comb.variant?.map((x) => x.variant).join(' - ')}</span>
            <span className='text-muted'>{comb.sku}</span>
          </div>
        )
      })}
    </div>
  )
}

export {ProductVariantCell}
