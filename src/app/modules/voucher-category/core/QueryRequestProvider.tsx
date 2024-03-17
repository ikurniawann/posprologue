import {FC, useState, createContext, useContext} from 'react'
import {
  WithChildren,
} from '../../../../_metronic/helpers'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { FilterVoucherCategory, initialFilterVoucherCategory } from './_models'

type ProductQueryRequestContextProps = {
  state: BaseRequest<FilterVoucherCategory>
  updateState: (updates: Partial<BaseRequest<FilterVoucherCategory>>) => void
}

const initialQueryRequest = {
  state: initialFilterVoucherCategory,
  updateState: () => {},
}

const QueryRequestContext = createContext<ProductQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<BaseRequest<FilterVoucherCategory>>(initialQueryRequest.state)

  const updateState = (updates: Partial<BaseRequest<FilterVoucherCategory>>) => {
    const updatedState = {...state, ...updates} as BaseRequest<FilterVoucherCategory>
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