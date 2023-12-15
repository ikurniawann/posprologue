import {FC, useState, createContext, useContext} from 'react'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { FilterCashFlow, initialFilter } from './_models'
import { WithChildren } from '@/_metronic/helpers'

type ProductQueryRequestContextProps = {
  state: FilterCashFlow
  updateState: (updates: Partial<FilterCashFlow>) => void
}

const initialQueryRequest = {
  state: initialFilter,
  updateState: () => {},
}

const QueryRequestContext = createContext<ProductQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<FilterCashFlow>(initialQueryRequest.state)

  const updateState = (updates: Partial<FilterCashFlow>) => {
    const updatedState = {...state, ...updates} as FilterCashFlow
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