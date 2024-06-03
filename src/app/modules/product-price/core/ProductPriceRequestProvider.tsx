import {createContext, FC, useContext, useState} from 'react'
import {WithChildren} from '@/_metronic/helpers'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import { useDetailResponse } from './DetailResponseProvider'
import { useParams } from 'react-router-dom'
import { useListView } from './ListViewProvider'
import { FilterProductPrice } from '../../order/core/_models'
import { initialFilterProductPrice } from './_models'
import { useProductPrice } from '@/app/modules/product-price/core/PriceProvider'

type ProductPriceRequestContextProps = {
  state: BaseRequest<FilterProductPrice>
  updateState: (updates: Partial<BaseRequest<FilterProductPrice>>) => void
}

const initialProductPriceRequest = {
  state: initialFilterProductPrice,
  updateState: () => {},
}

const ProductPriceRequestContext = createContext<ProductPriceRequestContextProps>(initialProductPriceRequest)

const ProductPriceRequestProvider: FC<WithChildren> = ({children}) => {
  const {itemSku} = useProductPrice()
  const [state, setState] = useState<BaseRequest<FilterProductPrice>>({
    ...initialProductPriceRequest.state,
    filter: {
      ...initialProductPriceRequest.state.filter,
      set_product_variant_sku: itemSku ? true : false,
      product_variant_sku: itemSku ? itemSku : ""
    }
  })

  const updateState = (updates: Partial<BaseRequest<FilterProductPrice>>) => {
    const updatedState = {...state, ...updates} as BaseRequest<FilterProductPrice>
    setState(updatedState)
  }

  return (
    <ProductPriceRequestContext.Provider value={{state, updateState}}>
      {children}
    </ProductPriceRequestContext.Provider>
  )
}

const useProductPriceRequest = () => useContext(ProductPriceRequestContext)
export {ProductPriceRequestProvider, useProductPriceRequest}
