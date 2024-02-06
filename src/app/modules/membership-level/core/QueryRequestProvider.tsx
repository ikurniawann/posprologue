import {FC, useState, createContext, useContext} from 'react'
import {
  WithChildren,
} from '../../../../_metronic/helpers'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { FilterMembershipLevel, initialFilter } from './_models'

type ProductQueryRequestContextProps = {
  state: BaseRequest<FilterMembershipLevel>
  updateState: (updates: Partial<BaseRequest<FilterMembershipLevel>>) => void
}

const initialQueryRequest = {
  state: initialFilter,
  updateState: () => {},
}

const QueryRequestContext = createContext<ProductQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<BaseRequest<FilterMembershipLevel>>(initialQueryRequest.state)

  const updateState = (updates: Partial<BaseRequest<FilterMembershipLevel>>) => {
    const updatedState = {...state, ...updates} as BaseRequest<FilterMembershipLevel>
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