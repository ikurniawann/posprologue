import {FC, useState, createContext, useContext} from 'react'
import {
  WithChildren,
} from '../../../../_metronic/helpers'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { FilterSalesInvoice, initialFilter } from './_models'

type ProductQueryRequestContextProps = {
  state: BaseRequest<FilterSalesInvoice>
  updateState: (updates: Partial<BaseRequest<FilterSalesInvoice>>) => void
}

const initialQueryRequest = {
  state: initialFilter,
  updateState: () => {},
}

const QueryRequestContext = createContext<ProductQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<BaseRequest<FilterSalesInvoice>>(initialQueryRequest.state)

  const updateState = (updates: Partial<BaseRequest<FilterSalesInvoice>>) => {
    const updatedState = {...state, ...updates} as BaseRequest<FilterSalesInvoice>
    setState(updatedState)
  }

  return (
    <QueryRequestContext.Provider value={{state, updateState}}>
      {children}
    </QueryRequestContext.Provider>
  )
}

const useQueryRequest = () => useContext(QueryRequestContext)
export {QueryRequestProvider, useQueryRequest}