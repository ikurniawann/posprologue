import {FC, useState, createContext, useContext} from 'react'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { FilterPaymentChannel, initialFilter } from './_model_payment_methods'
import { WithChildren } from '@/_metronic/helpers'

type ProductQueryRequestContextProps = {
  state: BaseRequest<FilterPaymentChannel>
  updateState: (updates: Partial<BaseRequest<FilterPaymentChannel>>) => void
}

const initialQueryRequest = {
  state: initialFilter,
  updateState: () => {},
}

const QueryRequestContext = createContext<ProductQueryRequestContextProps>(initialQueryRequest)

const QueryRequestPaymentMethodProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<BaseRequest<FilterPaymentChannel>>(initialQueryRequest.state)

  const updateState = (updates: Partial<BaseRequest<FilterPaymentChannel>>) => {
    const updatedState = {...state, ...updates} as BaseRequest<FilterPaymentChannel>
    setState(updatedState)
  }

  return (
    <QueryRequestContext.Provider value={{state, updateState}}>
      {children}
    </QueryRequestContext.Provider>
  )
}

const useQueryPaymentMethodRequest = () => useContext(QueryRequestContext)
export {QueryRequestPaymentMethodProvider, useQueryPaymentMethodRequest}