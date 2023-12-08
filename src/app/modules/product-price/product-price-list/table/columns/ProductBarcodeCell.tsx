import {FC} from 'react'
import {ProductByVariant} from '../../../core/_models'

type Props = {
  product: any
}

const ProductBarcodeCell: FC<Props> = ({product}) => {
  const combination = product.combination.find((x) => x.sku === product.alt_combination?.sku)

  return (
    // <div className='position-absolute left-0 right-0 top-0 bottom-0 w-100 h-100'>
    <div>
      {combination?.barcode}
      {/* {product.combination?.map((comb, i) => {
          if (i < (product.combination || []).length - 1) {
            return (
              <div
                key={comb.sku}
                className='border-bottom-dashed w-100 py-3 d-flex align-items-center'
                style={{borderColor: '#ccc', borderWidth: '1px', flex: 1}}
              >
                {comb.barcode}
              </div>
            )
          }
          return (
            <div key={comb.sku} className='w-100 py-3 d-flex align-items-center' style={{flex: 1}}>
              {comb.barcode}
            </div>
          )
        })} */}
    </div>
    //  </div>
  )
}

export {ProductBarcodeCell}
