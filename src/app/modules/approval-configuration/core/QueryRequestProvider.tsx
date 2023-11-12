import {FC, useState, createContext, useContext} from 'react'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { FilterApprovalConfiguration, initialFilter } from './_models'
import { WithChildren } from '@/_metronic/helpers'

type ProductQueryRequestContextProps = {
  state: BaseRequest<FilterApprovalConfiguration>
  updateState: (updates: Partial<BaseRequest<FilterApprovalConfiguration>>) => void
}

const initialQueryRequest = {
  state: initialFilter,
  updateState: () => {},
}

const QueryRequestContext = createContext<ProductQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<BaseRequest<FilterApprovalConfiguration>>(initialQueryRequest.state)

  const updateState = (updates: Partial<BaseRequest<FilterApprovalConfiguration>>) => {
    const updatedState = {...state, ...updates} as BaseRequest<FilterApprovalConfiguration>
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