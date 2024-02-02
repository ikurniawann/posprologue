import {FC, useState, createContext, useContext} from 'react'
import {
  WithChildren,
} from '../../../../_metronic/helpers'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { FilterVoucher, initialFilter } from './_models'

type ProductQueryRequestContextProps = {
  state: BaseRequest<FilterVoucher>
  updateState: (updates: Partial<BaseRequest<FilterVoucher>>) => void
}

const initialQueryRequest = {
  state: initialFilter,
  updateState: () => {},
}

const QueryRequestContext = createContext<ProductQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<BaseRequest<FilterVoucher>>(initialQueryRequest.state)

  const updateState = (updates: Partial<BaseRequest<FilterVoucher>>) => {
    const updatedState = {...state, ...updates} as BaseRequest<FilterVoucher>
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