import {FC, useState, createContext, useContext} from 'react'
import {
  QueryState,
  QueryRequestContextProps,
  WithChildren,
} from '../../../../../_metronic/helpers'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { FilterEmployee, initialFilter } from './_models'

type ProductQueryRequestContextProps = {
  state: BaseRequest<FilterEmployee>
  updateState: (updates: Partial<BaseRequest<FilterEmployee>>) => void
}

const initialQueryRequest = {
  state: initialFilter,
  updateState: () => {},
}

const QueryRequestContext = createContext<ProductQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<BaseRequest<FilterEmployee>>(initialQueryRequest.state)

  const updateState = (updates: Partial<BaseRequest<FilterEmployee>>) => {
    const updatedState = {...state, ...updates} as BaseRequest<FilterEmployee>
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
