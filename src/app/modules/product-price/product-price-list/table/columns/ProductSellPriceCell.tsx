import {FC} from 'react'
import {ProductByVariant} from '../../../core/_models'

type Props = {
  product: ProductByVariant
}

const ProductSellPriceCell: FC<Props> = ({product}) => {
  return (
    <div className='w-100 h-100 min-w-200px'>
      <div className='d-flex flex-column align-items-center h-100'>
        {product.combination?.map((comb, i) => {
          if (i < (product.combination || []).length - 1) {
            return (
              <div
                className='border-bottom-dashed w-100 p-3 d-flex flex-column justify-content-center'
                style={{borderColor: '#ccc', borderWidth: '1px', flex: 1}}
              >
                <input className='form-control py-2' />
                <span className='text-danger' style={{fontSize: 10}}>
                  Harga Jual belum diset
                </span>
              </div>
            )
          }
          return (
            <div className='w-100 p-3 d-flex flex-column justify-content-center' style={{flex: 1}}>
              <input className='form-control py-2' />
              <span className='text-danger' style={{fontSize: 10}}>
                Harga Jual belum diset
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export {ProductSellPriceCell}
