import {KTCard, KTCardBody, KTIcon, toAbsoluteUrl} from '@/_metronic/helpers'
import {FC} from 'react'
import {useDetailResponse} from '../../../core/DetailResponseProvider'
import {useProductPrice} from '../../../core/PriceProvider'
import {ProductPriceItem} from './ProductPriceItem'

const ProductPriceForm: FC = () => {
  const {selectedProduct} = useProductPrice()
  const {data} = useDetailResponse()

  return (
    <KTCardBody className='py-10 pe-10 h-100'>
      {selectedProduct && (
        <>
          <h3>Product Price - {selectedProduct?.name}</h3>
          <div className='d-flex flex-column gap-3 mt-4'>
            {(data?.variant || []).length > 0 ? (
              data?.variant?.map((variant) => (
                <ProductPriceItem key={variant.sku} variant={variant} />
              ))
            ) : (
              <p className='text-center'>No variants found</p>
            )}
          </div>
          <div className='mt-3 float-right d-flex flex-row justify-content-end'>
            <button className='btn btn-primary btn-sm'>Save</button>
          </div>
        </>
      )}

      {!selectedProduct && (
        <div className='h-100 d-flex flex-column justify-content-center align-items-center'>
          <img
            src={toAbsoluteUrl('/media/illustrations/sigma-1/3-dark.png')}
            className='w-200px mb-3'
          />
          <h5>Select product to edit the price</h5>
        </div>
      )}
    </KTCardBody>
  )
}

export {ProductPriceForm}
